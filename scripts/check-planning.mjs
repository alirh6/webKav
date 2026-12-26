import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { loadAssessmentCases, verifyAssessmentCases } from './assessment-cases.mjs';

export function validatePlanning(bundle) {
  const issues = [];
  const fail = (code,path,message) => issues.push({code,path,message});
  const files=['concepts','lessons','exercises','assessments','projects','scope-coverage','requirement-teaching-bindings','lab-catalog','planning-policy','legacy-id-map'];
  for(const name of files) if(bundle[name]?.schemaVersion!==1) fail('SCHEMA_VERSION',name,'Expected supplemental schemaVersion 1');
  const collections={};
  for(const name of ['concepts','lessons','exercises','assessments','projects']) {
    const value=bundle[name]?.[name];
    if(!Array.isArray(value)) fail('COLLECTION',name,'Expected collection array');
    collections[name]=Array.isArray(value)?new Map(value.map((row)=>[row.id,row])):new Map();
  }
  if(issues.length) return {ok:false,issues};
  const source=bundle.sourceText;
  const lines=source.split(/\r?\n/);
  const hash=createHash('sha256').update(bundle.sourceBytes).digest('hex');
  const nonblank=(value)=>typeof value==='string'&&value.trim().length>0;
  const sameIds=(left,right)=>Array.isArray(left)&&Array.isArray(right)&&new Set(left).size===left.length&&new Set(right).size===right.length&&left.length===right.length&&left.every((id)=>right.includes(id));
  const expected=lines.flatMap((line,i)=>((i+1>=319&&i+1<=762)||(i+1>=776&&i+1<=793)||(i+1>=807&&i+1<=816))&&line.startsWith('- ')?[i+1]:[]);
  const expectedSet=new Set(expected);
  // Preserve the source spelling; normalize only the bullet and final full stop.
  const sourceTopic=(line)=>expectedSet.has(line)?lines[line-1].slice(2).replace(/\.$/,''):undefined;
  const coverage=bundle['scope-coverage'];
  if(coverage.sourceHash!==hash) fail('SOURCE_HASH','scope-coverage.sourceHash','Source bytes do not match coverage hash');
  if(!Array.isArray(coverage.coverage) || !Array.isArray(coverage.expectedTopicLines)) fail('COVERAGE','scope-coverage','Expected topic arrays');
  const rows=Array.isArray(coverage.coverage)?coverage.coverage:[];
  const coverageByLine=new Map();
  for(const [i,row] of rows.entries()) {
    const path=`scope-coverage.coverage[${i}]`;
    if(coverageByLine.has(row.sourceLine)) fail('DUPLICATE_COVERAGE',path,'Repeated source line');
    coverageByLine.set(row.sourceLine,row);
    if(!expectedSet.has(row.sourceLine)) fail('SOURCE_LINE',path,'Not a required source topic line');
    else if(row.sourceTopic!==sourceTopic(row.sourceLine)) fail('SOURCE_TOPIC',`${path}.sourceTopic`,'Topic must exactly quote the normalized source bullet');
    const concept=collections.concepts.get(row.conceptId);
    if(!concept||['sourceLine','lessonId','exerciseId','assessmentId'].some((field)=>row[field]!==concept[field])) fail('COVERAGE_MISMATCH',path,'Coverage differs from its concept record');
  }
  for(const line of expected) if(!coverageByLine.has(line)) fail('UNMAPPED_TOPIC',`source:${line}`,lines[line-1]);
  if(JSON.stringify(coverage.expectedTopicLines)!==JSON.stringify(expected)) fail('TOPIC_DENOMINATOR','scope-coverage.expectedTopicLines','Expected denominator must match original source');
  for(const concept of collections.concepts.values()) {
    const path=`concepts.${concept.id}`;
    if(concept.sourceLine!=null) {
      if(!expectedSet.has(concept.sourceLine)) fail('SOURCE_LINE',`${path}.sourceLine`,'Not a required source topic line');
      else if(concept.sourceTopic!==sourceTopic(concept.sourceLine)) fail('SOURCE_TOPIC',`${path}.sourceTopic`,'Topic must exactly quote the normalized source bullet');
      if(coverageByLine.get(concept.sourceLine)?.conceptId!==concept.id) fail('COVERAGE_MISMATCH',path,'Source concept has no matching coverage row');
    }
    const lesson=collections.lessons.get(concept.lessonId);
    if(!Array.isArray(lesson?.conceptIds)||!lesson.conceptIds.includes(concept.id)) fail('CONCEPT_TEACHING',path,'Concept must be taught by its named lesson');
    for(const [field,collection] of [['exerciseId','exercises'],['assessmentId','assessments']]) {
      if(collections[collection].get(concept[field])?.conceptId!==concept.id) fail('CONCEPT_CONTRACT',`${path}.${field}`,'Concept must have a matching exercise/assessment');
    }
    if(!Array.isArray(concept.projectIds)||!concept.projectIds.length) fail('PROJECT_REFERENCE',`${path}.projectIds`,'Expected project applications');
    else for(const id of concept.projectIds) {
      const project=collections.projects.get(id);
      if(!Array.isArray(project?.conceptIds)||!project.conceptIds.includes(concept.id)) fail('PROJECT_APPLICATION',`${path}.projectIds`,'Concept application must be reciprocated by the project');
    }
  }
  const bindings=bundle['requirement-teaching-bindings'];
  if(bindings.sourceHash!==hash) fail('SOURCE_HASH','requirement-teaching-bindings.sourceHash','Wrong source hash');
  if(!Array.isArray(bindings.bindings)) fail('BINDINGS','requirement-teaching-bindings','Expected bindings array');
  const seen=new Set();
  for(const [i,row] of (Array.isArray(bindings.bindings)?bindings.bindings:[]).entries()) {
    const path=`requirement-teaching-bindings.bindings[${i}]`;
    if(seen.has(row.sourceLine)) fail('DUPLICATE_BINDING',path,'Repeated source line');
    seen.add(row.sourceLine);
    if(!expectedSet.has(row.sourceLine)) fail('SOURCE_LINE',path,'Not a required source topic line');
    if(row.requirementId!==`SRC-L${String(row.sourceLine).padStart(4,'0')}`) fail('SOURCE_ID',path,'Requirement ID and source line differ');
    for(const [field,collection] of [['conceptId','concepts'],['lessonId','lessons'],['exerciseId','exercises'],['assessmentId','assessments']]) {
      if(!collections[collection].has(row[field])) fail('BINDING_REFERENCE',`${path}.${field}`,'Unknown ID');
    }
    const c=collections.concepts.get(row.conceptId);
    if(c && (c.lessonId!==row.lessonId || c.exerciseId!==row.exerciseId || c.assessmentId!==row.assessmentId || c.sourceLine!==row.sourceLine)) fail('BINDING_MISMATCH',path,'Binding differs from concept record');
    const covered=coverageByLine.get(row.sourceLine);
    if(!covered||['conceptId','lessonId','exerciseId','assessmentId'].some((field)=>covered[field]!==row[field])) fail('COVERAGE_BINDING_MISMATCH',path,'Coverage and binding must identify the same teaching records');
    if(!Array.isArray(row.projectIds)||!row.projectIds.length||row.projectIds.some((id)=>!collections.projects.has(id))) fail('PROJECT_REFERENCE',path,'Expected existing project applications');
    if(c&&!sameIds(row.projectIds,c.projectIds)) fail('BINDING_PROJECT_MISMATCH',path,'Binding must list the concept project applications exactly');
    if(row.status!=='planned'||!Array.isArray(row.acceptanceEvidence)||row.acceptanceEvidence.length) fail('UNSUPPORTED_ACCEPTANCE',path,'Bindings describe plans, not accepted artifacts');
  }
  for(const line of expected) if(!seen.has(line)) fail('MISSING_BINDING',`source:${line}`,'Topic has no exact teaching binding');

  for(const lesson of collections.lessons.values()) {
    if(!Array.isArray(lesson.prerequisiteLessonIds)||lesson.prerequisiteLessonIds.some((id)=>!collections.lessons.has(id))) fail('LESSON_PREREQUISITE',`lessons.${lesson.id}.prerequisiteLessonIds`,'Expected existing hard lesson prerequisites');
  }
  const visitedLessons=new Set(), activeLessons=new Set();
  const visitLesson=(id)=>{
    if(activeLessons.has(id)) { fail('LESSON_CYCLE',`lessons.${id}`,'Hard lesson prerequisites contain a cycle'); return; }
    if(visitedLessons.has(id)) return;
    visitedLessons.add(id);
    activeLessons.add(id);
    const prerequisites=collections.lessons.get(id)?.prerequisiteLessonIds;
    if(Array.isArray(prerequisites)) for(const prerequisite of prerequisites) if(collections.lessons.has(prerequisite)) visitLesson(prerequisite);
    activeLessons.delete(id);
  };
  for(const id of collections.lessons.keys()) visitLesson(id);
  for(const project of collections.projects.values()) {
    const path=`projects.${project.id}`;
    if(!Array.isArray(project.prerequisiteLessonIds)||!project.prerequisiteLessonIds.length||project.prerequisiteLessonIds.some((id)=>!collections.lessons.has(id))) fail('PROJECT_PREREQUISITE',`${path}.prerequisiteLessonIds`,'Expected nonempty existing lesson prerequisites');
    // Start with the named lessons themselves, then walk only hard prerequisites.
    const pending=Array.isArray(project.prerequisiteLessonIds)?[...project.prerequisiteLessonIds]:[];
    const closure=new Set();
    while(pending.length) {
      const id=pending.pop();
      if(closure.has(id)||!collections.lessons.has(id)) continue;
      closure.add(id);
      const prerequisites=collections.lessons.get(id).prerequisiteLessonIds;
      if(Array.isArray(prerequisites)) pending.push(...prerequisites);
    }
    if(!Array.isArray(project.conceptIds)||!project.conceptIds.length) fail('PROJECT_CONCEPT',`${path}.conceptIds`,'Expected applied concepts');
    else for(const id of project.conceptIds) {
      const concept=collections.concepts.get(id);
      if(!concept) { fail('PROJECT_CONCEPT',`${path}.conceptIds`,'Unknown applied concept'); continue; }
      if(!Array.isArray(concept.projectIds)||!concept.projectIds.includes(project.id)) fail('PROJECT_APPLICATION',`${path}.conceptIds`,'Project application must be reciprocated by the concept');
      if(!closure.has(concept.lessonId)) fail('PROJECT_TEACHING_PREREQUISITE',`${path}.conceptIds.${id}`,'Applied concept teaching lesson is absent from the inclusive hard prerequisite closure');
    }
  }
  for(const exercise of collections.exercises.values()) {
    const path=`exercises.${exercise.id}`;
    if(exercise.status!=='planned') fail('EXERCISE_STATUS',path,'Expected a planned exercise');
    for(const field of ['inputSpec','expectedArtifact']) if(!nonblank(exercise[field])) fail('EXERCISE_FIELD',`${path}.${field}`,'Expected nonblank planned exercise contract');
  }
  for(const assessment of collections.assessments.values()) {
    const path=`assessments.${assessment.id}`;
    if(assessment.reviewStatus!=='planned') fail('ASSESSMENT_STATUS',path,'Expected a planned assessment');
    if(!nonblank(assessment.taskSpec)) fail('ASSESSMENT_TASK',`${path}.taskSpec`,'Expected nonblank planned task');
    if(!Array.isArray(assessment.rubric)||!assessment.rubric.length||assessment.rubric.some((row)=>!row||!nonblank(row.criterion)||!Number.isFinite(row.weight)||row.weight<=0)||Math.abs(assessment.rubric.reduce((sum,row)=>sum+(row?.weight??0),0)-100)>1e-9) fail('ASSESSMENT_RUBRIC',`${path}.rubric`,'Expected named rubric criteria with positive numeric weights totaling 100');
    if(!Array.isArray(assessment.criticalFailures)||!assessment.criticalFailures.length||assessment.criticalFailures.some((value)=>!nonblank(value))) fail('ASSESSMENT_CRITICAL_FAILURES',`${path}.criticalFailures`,'Expected nonblank critical failure conditions');
    const evidence=assessment.evidenceContract;
    for(const [field,value] of Object.entries({selfReport:'separate',localExecution:'command/env/version/output/timestamp',independentReview:'not-performed',identityGuarantee:false})) {
      if(!evidence||evidence[field]!==value) fail('ASSESSMENT_EVIDENCE',`${path}.evidenceContract.${field}`,'Expected the planned evidence contract; no execution, review or identity acceptance is established');
    }
  }
  const labs=bundle['lab-catalog']?.labs;
  if(!Array.isArray(labs)) fail('LAB_COLLECTION','lab-catalog','Expected labs array');
  else {
    const ids=new Set();
    for(const [i,lab] of labs.entries()) {
      const path=`lab-catalog.labs[${i}]`;
      if(ids.has(lab.id)) fail('DUPLICATE_LAB',path,'Repeated lab ID');
      ids.add(lab.id);
      for(const field of ['id','title','learningObjective','method','expectedOutput','resetMethod','inputData','plannedContract','plannedResetContract']) {
        if(typeof lab[field]!=='string'||!lab[field].trim()) fail('LAB_FIELD',`${path}.${field}`,'Expected nonblank string');
      }
      if(lab.status!=='planned'||lab.offline!==true||lab.internetRequired!==false) fail('LAB_STATUS',path,'Lab is an offline plan, not a delivered feature');
      if(!Number.isInteger(lab.seed)||!lab.logicalClock||!lab.initialState||!Array.isArray(lab.faultSequence)||!Array.isArray(lab.delayScheduleMs)) fail('LAB_CONTROLS',path,'Missing deterministic controls');
    }
    for(let line=834;line<=860;line++) if(!labs.some((lab)=>lab.sourceMissionLines?.includes(line))) fail('MISSING_LAB_SCENARIO',`source:${line}`,lines[line-1]);
  }
  for(const id of ['P-A','P-B','P-C','P-D','P-E']) if(!collections.projects.has(id)) fail('MISSING_CAPSTONE',id,'Required capstone contract is absent');
  const aliases=bundle['legacy-id-map']?.aliases;
  if(!Array.isArray(aliases)||aliases.length!==18) fail('LEGACY_ALIASES','legacy-id-map','Expected 18 old coarse concept aliases');
  else for(const alias of aliases) {
    if(!Array.isArray(alias.replacementConceptIds)||alias.replacementConceptIds.some((id)=>!collections.concepts.has(id))) fail('ALIAS_REFERENCE',alias.oldId,'Alias must resolve to current concepts');
  }
  const policy=bundle['planning-policy'];
  if(policy.status!=='planned'||!nonblank(policy.diagnostic?.id)||policy.diagnostic?.status!=='planned'||!nonblank(policy.final?.id)||policy.final?.status!=='planned') fail('POLICY','planning-policy','Expected planned policy, diagnostic and final contracts');
  const metricIds=['throughput','latency','latency-percentiles','memory-usage','cpu-usage','retry-ratio','extraction-success','data-completeness','queue-latency','recovery-time','error-rate','resource-consumption'];
  const nonRatioMetrics=new Set(['latency','latency-percentiles','memory-usage','queue-latency','recovery-time']);
  const metrics=policy.metrics;
  if(!Array.isArray(metrics?.required)||!sameIds(metrics.required.map((metric)=>metric?.id),metricIds)) fail('POLICY_METRIC_IDS','planning-policy.metrics.required','Expected exactly the twelve charter metric IDs without duplicates');
  for(const [i,metric] of (Array.isArray(metrics?.required)?metrics.required:[]).entries()) {
    const path=`planning-policy.metrics.required[${i}]`;
    for(const field of ['formula','boundary','tool','environment','dataVolume','repetitions','variability','interpretationLimit']) {
      if(!nonblank(metric?.[field])) fail('POLICY_METRIC_FIELD',`${path}.${field}`,'Expected a nonblank measurement definition, not a measured result');
    }
    const ratio=metric?.numeratorDenominator;
    if(nonRatioMetrics.has(metric?.id)) {
      if(ratio?.applicable!==false||!nonblank(ratio.reason)||ratio.numerator!=null||ratio.denominator!=null) fail('POLICY_METRIC_RATIO',`${path}.numeratorDenominator`,'Non-ratio metrics require explicit non-applicability and its reason');
    } else if(ratio?.applicable!==true||!nonblank(ratio.numerator)||!nonblank(ratio.denominator)) fail('POLICY_METRIC_RATIO',`${path}.numeratorDenominator`,'Ratio metrics require a defined numerator and denominator');
  }
  if(metrics?.baselineBeforeTarget!==true||metrics?.baselineStatus!=='not-measured'||metrics?.targetStatus!=='not-set'||!nonblank(metrics?.baselinePolicy)) fail('POLICY_METRIC_BASELINE','planning-policy.metrics','A real baseline is required before a same-environment target; this plan establishes neither');
  const contentTypes=['persian-text','english-term','inline-code','code-block','url','file-path','command','math','quotation','table-cell'];
  if(!sameIds(policy.reader?.contentTypes,contentTypes)) fail('POLICY_READER_TYPES','planning-policy.reader.contentTypes','Expected exactly ten required semantic types without duplicates');
  // These named rules are policy requirements, not evidence of rendered Reader behavior.
  const bidiRules=['Persian container dir=rtl','English term isolated dir=ltr','unicode-bidi isolate or standards-equivalent display isolation','technical term component','code/variable/url/path/command separated and isolated','code blocks ltr','Persian code comments use suitable direction when needed','test punctuation, parentheses, brackets and numbering in mixed text','avoid unnecessary bidi overrides and fragile direction hacks','never infer direction from first character'];
  if(!sameIds(policy.reader?.bidiRules,bidiRules)) fail('POLICY_BIDI_RULES','planning-policy.reader.bidiRules','Expected all ten required BiDi rules without duplicates');
  const final=policy.final;
  const floors={core:'L3',architecture:'L4',security:'L4',reliability:'L4',systemDesign:'L4'};
  if(!final?.masteryFloors||!sameIds(Object.keys(final.masteryFloors),Object.keys(floors))||Object.entries(floors).some(([area,level])=>final.masteryFloors[area]!==level)) fail('POLICY_FINAL_FLOORS','planning-policy.final.masteryFloors','Expected per-concept L3 core and L4 architecture/security/reliability/system-design floors');
  if(!Number.isFinite(final?.minimumAggregateScore)||final.minimumAggregateScore<70||final.minimumAggregateScore>100||final.criticalFailuresAllowed!==0||final.aggregateCannotCompensateForFailedCriterion!==true) fail('POLICY_FINAL_CRITERIA','planning-policy.final','Aggregate score cannot compensate for failed criteria or critical failures');
  if(!sameIds(final?.requiredPerConceptEvidence,['conceptId','targetLevel','artifact','result','reviewStatus'])||final?.missingEvidenceResult!=='needs-review') fail('POLICY_FINAL_EVIDENCE','planning-policy.final','Require per-concept evidence and needs-review for missing evidence');
  if(!sameIds(final?.L5Requires,['independent review','architecture defense'])) fail('POLICY_FINAL_L5','planning-policy.final.L5Requires','L5 requires independent review and architecture defense');
  return {ok:issues.length===0,issues,counts:{concepts:collections.concepts.size,lessons:collections.lessons.size,projects:collections.projects.size,sourceTopics:expected.length,bindings:seen.size,labs:labs?.length??0},scope:'Planning source/topic/ID/lab structure only; not scientific acceptance.'};
}

export async function loadPlanning(root) {
  const names=['concepts','lessons','exercises','assessments','projects','scope-coverage','requirement-teaching-bindings','lab-catalog','planning-policy','legacy-id-map'];
  const entries=await Promise.all(names.map(async(name)=>[name,JSON.parse(await readFile(resolve(root,'docs/curriculum/data',`${name}.json`),'utf8'))]));
  const sourceBytes=await readFile(resolve(root,'docs/project-control/sources/mission-original.txt'));
  return {...Object.fromEntries(entries),sourceBytes,sourceText:sourceBytes.toString('utf8')};
}
if(process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const bundle=await loadPlanning(resolve(import.meta.dirname,'..'));
    const report=validatePlanning(bundle);
    if(report.ok) {
      const cases=await loadAssessmentCases();
      verifyAssessmentCases(cases,bundle.assessments.assessments);
      report.counts.independentCases=cases.size;
    }
    console.log(JSON.stringify(report,null,2));
    process.exitCode=report.ok?0:1;
  } catch(error) { console.log(JSON.stringify({ok:false,issues:[{code:'LOAD_ERROR',message:error.message}]})); process.exitCode=1; }
}
