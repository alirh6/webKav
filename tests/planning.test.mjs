import { describe, expect, it } from 'vitest';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { loadPlanning, validatePlanning } from '../scripts/check-planning.mjs';
import { foundationTopicContracts } from '../scripts/curriculum-foundation-contracts.mjs';
import { rightsTopicContracts } from '../scripts/curriculum-rights-contracts.mjs';
import { resolve } from 'node:path';

const root=resolve(import.meta.dirname,'..');
const sourceBytes=await readFile(resolve(root,'docs/project-control/sources/mission-original.txt'));
const sourceText=sourceBytes.toString('utf8');
const sourceHash=createHash('sha256').update(sourceBytes).digest('hex');
const sourceLines=sourceText.split(/\r?\n/);
const requiredLines=[];
const requiredMetricIds=['throughput','latency','latency-percentiles','memory-usage','cpu-usage','retry-ratio','extraction-success','data-completeness','queue-latency','recovery-time','error-rate','resource-consumption'];
const ratioMetricIds=new Set(['throughput','cpu-usage','retry-ratio','extraction-success','data-completeness','error-rate','resource-consumption']);
const bidiRules=['Persian container dir=rtl','English term isolated dir=ltr','unicode-bidi isolate or standards-equivalent display isolation','technical term component','code/variable/url/path/command separated and isolated','code blocks ltr','Persian code comments use suitable direction when needed','test punctuation, parentheses, brackets and numbering in mixed text','avoid unnecessary bidi overrides and fragile direction hacks','never infer direction from first character'];
const semanticTypes=['persian-text','english-term','inline-code','code-block','url','file-path','command','math','quotation','table-cell'];
function policySample() {
  return {
    schemaVersion:1,status:'planned',
    metrics:{
      baselineBeforeTarget:true,baselineStatus:'not-measured',targetStatus:'not-set',
      baselinePolicy:'Measure a real local baseline before setting a target in the same environment and workload.',
      required:requiredMetricIds.map((id)=>({
        id,formula:'A declared measurement formula with explicit units.',
        numeratorDenominator:ratioMetricIds.has(id)?{applicable:true,numerator:'Declared numerator population.',denominator:'Declared denominator population; report undefined when empty.'}:{applicable:false,reason:'This measure is a duration, quantile, or byte gauge, not a ratio.'},
        boundary:'Named start/end, population and included stages.',tool:'Named planned tool and version/resolution recorded at execution.',
        environment:'OS, runtime, CPU, RAM, limits and concurrency recorded per run.',dataVolume:'Input and output volume, fixture and failure mix recorded per run.',
        repetitions:'Warmup, repeated runs and exclusion reasons declared.',variability:'Raw runs, central summary and range retained.',interpretationLimit:'Limits and sources of variation are stated.',
      })),
    },
    reader:{contentTypes:[...semanticTypes],bidiRules:[...bidiRules]},
    diagnostic:{id:'D-001',status:'planned'},
    final:{id:'F-001',status:'planned',minimumAggregateScore:70,criticalFailuresAllowed:0,
      masteryFloors:{core:'L3',architecture:'L4',security:'L4',reliability:'L4',systemDesign:'L4'},
      requiredPerConceptEvidence:['conceptId','targetLevel','artifact','result','reviewStatus'],missingEvidenceResult:'needs-review',
      aggregateCannotCompensateForFailedCriterion:true,L5Requires:['independent review','architecture defense']},
  };
}
for(const [start,end] of [[319,762],[776,793],[807,816]]) {
  for(let line=start;line<=end;line++) if(sourceLines[line-1].startsWith('- ')) requiredLines.push(line);
}

// Independent complete plans keep mutation tests meaningful while generated data migrates.
function sample() {
  const concepts=requiredLines.map((sourceLine)=>({
    id:`C-${sourceLine}`,sourceLine,sourceTopic:sourceLines[sourceLine-1].slice(2).replace(/\.$/,''),
    lessonId:'L-foundation',exerciseId:`E-${sourceLine}`,assessmentId:`A-${sourceLine}`,
    projectIds:sourceLine===319?['P-A','P-B','P-C','P-D','P-E']:['P-E'],status:'planned',
  }));
  const lessons=[
    {id:'L-foundation',conceptIds:concepts.map((c)=>c.id),prerequisiteLessonIds:[]},
    {id:'L-application',conceptIds:[],prerequisiteLessonIds:['L-foundation']},
    {id:'L-final',conceptIds:[],prerequisiteLessonIds:['L-application']},
    {id:'L-unrelated',conceptIds:[],prerequisiteLessonIds:[]},
  ];
  const exercises=concepts.map((c)=>({id:c.exerciseId,conceptId:c.id,status:'planned',inputSpec:'A versioned local fixture with an unseen variation.',expectedArtifact:'Independent code, output and failure analysis.'}));
  const assessments=concepts.map((c)=>({
    id:c.assessmentId,conceptId:c.id,reviewStatus:'planned',taskSpec:'Solve the unseen local fixture and explain the observed failure.',
    rubric:[{criterion:'Correct result',weight:60},{criterion:'Failure analysis and evidence',weight:40}],
    criticalFailures:['Claiming an unexecuted result as successful'],
    evidenceContract:{selfReport:'separate',localExecution:'command/env/version/output/timestamp',independentReview:'not-performed',identityGuarantee:false},
  }));
  const projects=['P-A','P-B','P-C','P-D','P-E'].map((id)=>({
    id,conceptIds:id==='P-E'?concepts.map((c)=>c.id):[concepts[0].id],
    prerequisiteLessonIds:id==='P-E'?['L-final']:['L-foundation'],status:'planned',
  }));
  const coverage=concepts.map(({sourceLine,sourceTopic,id,lessonId,exerciseId,assessmentId})=>({sourceLine,sourceTopic,conceptId:id,lessonId,exerciseId,assessmentId,status:'planned'}));
  const bindings=concepts.map(({sourceLine,id,lessonId,exerciseId,assessmentId,projectIds})=>({
    requirementId:`SRC-L${sourceLine.toString().padStart(4,'0')}`,sourceLine,conceptId:id,lessonId,exerciseId,assessmentId,
    projectIds:[...projectIds],status:'planned',acceptanceEvidence:[],
  }));
  const labs=Array.from({length:27},(_,i)=>({
    id:`LAB-${i}`,sourceMissionLines:[834+i],title:'Local lab',learningObjective:'Observe the failure',method:'Inject a deterministic fault',
    expectedOutput:'Recorded output',resetMethod:'Restore the initial state',inputData:'Local fixture',plannedContract:'Output contract',plannedResetContract:'Reset contract',
    status:'planned',offline:true,internetRequired:false,seed:i,logicalClock:{start:0},initialState:{},faultSequence:[],delayScheduleMs:[],
  }));
  return {
    sourceBytes,sourceText,
    concepts:{schemaVersion:1,concepts},lessons:{schemaVersion:1,lessons},exercises:{schemaVersion:1,exercises},
    assessments:{schemaVersion:1,assessments},projects:{schemaVersion:1,projects},
    'scope-coverage':{schemaVersion:1,sourceHash,expectedTopicLines:[...requiredLines],coverage},
    'requirement-teaching-bindings':{schemaVersion:1,sourceHash,bindings},'lab-catalog':{schemaVersion:1,labs},
    'legacy-id-map':{schemaVersion:1,aliases:Array.from({length:18},(_,i)=>({oldId:`old-${i}`,replacementConceptIds:[concepts[0].id]}))},
    'planning-policy':policySample(),
  };
}

function expectIssue(bundle,code) {
  const result=validatePlanning(bundle);
  expect(result.ok).toBe(false);
  expect(result.issues).toEqual(expect.arrayContaining([expect.objectContaining({code})]));
  return result;
}

describe('generated planning integration',()=>{
  it('binds all 395 mission topics including rights to planning IDs and all lab scenarios',async()=>{
    const report=validatePlanning(await loadPlanning(root));
    expect(report.counts.sourceTopics).toBe(395);
    expect(report.counts.labs).toBe(27);
    expect(report.issues).toEqual([]);
  });
  it('uses meaningful English titles and the ordered nine-step ladder without losing specialist notes',async()=>{
    const bundle=await loadPlanning(root);
    const lessons=new Map(bundle.lessons.lessons.map(l=>[l.id,l]));
    for(const c of bundle.concepts.concepts) {
      expect(c.titleEn.replace(/\band\b/gi,'')).toMatch(/[a-z]/i);
      if(['L-js-control-flow','L-js-collections'].includes(c.lessonId)) expect(c.titleEn).toBe(lessons.get(c.lessonId).titleEn);
    }
    for(const l of lessons.values()) {
      const manual=['L-orientation','L-rights'].includes(l.id);
      expect(l.teachingPlan.map(step=>step.split(':')[0])).toEqual(['فهم مفهوم','مشاهده رفتار','اجرای مثال',manual?'تحلیل تصمیم':'تحلیل کد','مشاهده شکست','تشخیص خطا','اصلاح','تمرین مستقل','انتقال دانش به مسئله جدید']);
      if(manual) expect(l.teachingPlan[3]).toContain('به‌جای تحلیل کد');
    }
    expect(lessons.get('L-js-collections').teachingFocus.join(' ')).toContain('for...of');
    expect(lessons.get('L-js-control-flow').teachingFocus.join(' ')).toContain('off-by-one');
    expect(lessons.get('L-ts-generics').teachingFocus.join(' ')).toContain('392');
  });
  it('keeps only reviewed phase-zero hard locks, mirrored in both directions without a redundant path',async()=>{
    const bundle=await loadPlanning(root);
    const {relations}=JSON.parse(await readFile(resolve(root,'docs/curriculum/data/concept-relations.json'),'utf8'));
    const hard=relations.filter(r=>r.type==='hard-prerequisite');
    const byId=new Map(bundle.concepts.concepts.map(c=>[c.id,c]));
    const phaseZero=hard.filter(r=>/^C-(orientation|rights)-/.test(r.to));
    const sourceLine=id=>byId.get(id).sourceLine;
    const expected=['319>320','322>325','324>325','321>326','323>327','322>328','322>807','322>812','328>810','328>813','328>814','807>808','807>809','807>811','807>816'];
    expect(phaseZero.map(({from,to})=>`${sourceLine(from)}>${sourceLine(to)}`).sort()).toEqual(expected.sort());
    expect(new Set(phaseZero.map(r=>r.rationale.trim())).size).toBe(expected.length);
    for(const c of byId.values()) {
      expect(hard.filter(r=>r.to===c.id).map(r=>r.from).sort()).toEqual([...c.prerequisites].sort());
    }
    const ancestors=id=>byId.get(id).prerequisites.flatMap(p=>[p,...ancestors(p)]);
    for(const {from,to} of phaseZero) {
      expect(sourceLine(from)).toBeLessThan(sourceLine(to));
      expect(byId.get(to).prerequisites.filter(p=>p!==from).flatMap(ancestors)).not.toContain(from);
    }
    expect(byId.get('C-rights-815').prerequisites).toEqual([]);
    expect(ancestors('C-rights-816')).toEqual(['C-rights-807','C-orientation-322']);
    expect(bundle.lessons.lessons.find(l=>l.id==='L-rights').prerequisiteLessonIds).toEqual(['L-orientation']);
  });
  it('integrates dedicated phase-zero contracts without accepting planned work',async()=>{
    const bundle=await loadPlanning(root);
    const lines=[...Array.from({length:10},(_,i)=>319+i),...Array.from({length:10},(_,i)=>807+i)];
    const concepts=new Map(bundle.concepts.concepts.map((concept)=>[concept.sourceLine,concept]));
    const exercises=new Map(bundle.exercises.exercises.map((exercise)=>[exercise.conceptId,exercise]));
    const assessments=new Map(bundle.assessments.assessments.map((assessment)=>[assessment.conceptId,assessment]));
    for(const sourceLine of lines) {
      const concept=concepts.get(sourceLine);
      const exercise=exercises.get(concept.id);
      const assessment=assessments.get(concept.id);
      const lesson=bundle.lessons.lessons.find(l=>l.id===concept.lessonId);
      const contract=(sourceLine<807 ? foundationTopicContracts : rightsTopicContracts).get(sourceLine);
      expect(lesson.manualTeaching.topicPreparation[sourceLine]).toBeTruthy();
      expect(concept).toMatchObject({masteryLevel:'L4',masteryCriteria:contract.masteryCriteria});
      expect(exercise).toMatchObject({status:'planned',inputSpec:contract.inputSpec,expectedArtifact:contract.expectedArtifact,acceptanceCriteria:contract.acceptanceCriteria ?? contract.masteryCriteria});
      expect(assessment).toMatchObject({taskSpec:contract.taskSpec,rubric:contract.rubric,criticalFailures:contract.criticalFailures,targetLevel:'L4',assessmentMode:'manual-only',localExecutionRequired:false,evidenceContract:{independentReview:'not-performed'}});
      expect(concept.status).toBe('planned');
      expect(concept.masteryCriteria.length).toBeGreaterThanOrEqual(3);
      if(sourceLine>=813) expect(concept.plannedArtifact).not.toBe(`artifacts/${assessment.id}/`);
      expect(exercise.inputSpec.length).toBeGreaterThan(300);
      expect(exercise.expectedArtifact).not.toBe('کد/تحلیل مستقل، ورودی و خروجی، فرمان اجرا، نسخه، سناریوی شکست و دلیل انتخاب');
      expect(assessment.rubric.reduce((sum,row)=>sum+row.weight,0)).toBe(100);
      expect(assessment.criticalFailures.length).toBeGreaterThanOrEqual(4);
      expect(assessment.reviewStatus).toBe('planned');
    }
  });
});

describe('synthetic planning validation',()=>{
  it('accepts a complete policy contract without measured baselines or Reader acceptance',()=>{
    const policy=policySample();
    expect(policy.metrics.required).toHaveLength(12);
    expect(policy.reader.bidiRules).toHaveLength(10);
    expect(policy.reader.contentTypes).toHaveLength(10);
    const report=validatePlanning(sample());
    expect(report.issues).toEqual([]);
    expect(report.ok).toBe(true);
    expect(report.counts.sourceTopics).toBe(395);
    expect(report.counts.bindings).toBe(395);
    expect(report.scope).toContain('not scientific acceptance');
  });
  it.each([
    ['missing metric',(p)=>{p.metrics.required.pop();},'POLICY_METRIC_IDS'],
    ['extra metric',(p)=>{p.metrics.required.push({...p.metrics.required[0],id:'made-up'});},'POLICY_METRIC_IDS'],
    ['duplicate metric',(p)=>{p.metrics.required[1].id=p.metrics.required[0].id;},'POLICY_METRIC_IDS'],
    ['missing formula',(p)=>{delete p.metrics.required[0].formula;},'POLICY_METRIC_FIELD'],
    ['missing boundary',(p)=>{p.metrics.required[0].boundary=' ';},'POLICY_METRIC_FIELD'],
    ['missing tool',(p)=>{delete p.metrics.required[0].tool;},'POLICY_METRIC_FIELD'],
    ['missing environment',(p)=>{delete p.metrics.required[0].environment;},'POLICY_METRIC_FIELD'],
    ['missing data volume',(p)=>{delete p.metrics.required[0].dataVolume;},'POLICY_METRIC_FIELD'],
    ['missing repetitions',(p)=>{delete p.metrics.required[0].repetitions;},'POLICY_METRIC_FIELD'],
    ['missing variability',(p)=>{delete p.metrics.required[0].variability;},'POLICY_METRIC_FIELD'],
    ['missing interpretation limit',(p)=>{delete p.metrics.required[0].interpretationLimit;},'POLICY_METRIC_FIELD'],
    ['ratio without numerator',(p)=>{delete p.metrics.required[0].numeratorDenominator.numerator;},'POLICY_METRIC_RATIO'],
    ['ratio without denominator',(p)=>{delete p.metrics.required[0].numeratorDenominator.denominator;},'POLICY_METRIC_RATIO'],
    ['non-ratio without explicit applicability reason',(p)=>{delete p.metrics.required[1].numeratorDenominator.reason;},'POLICY_METRIC_RATIO'],
    ['non-ratio disguised as a ratio',(p)=>{p.metrics.required[1].numeratorDenominator={applicable:true,numerator:'fake',denominator:'fake'};},'POLICY_METRIC_RATIO'],
    ['invented latency ratio',(p)=>{p.metrics.required.find((m)=>m.id==='latency').numeratorDenominator={applicable:true,numerator:'elapsed time',denominator:'operations'};},'POLICY_METRIC_RATIO'],
    ['measured baseline claim',(p)=>{p.metrics.baselineStatus='measured';},'POLICY_METRIC_BASELINE'],
    ['target before baseline',(p)=>{p.metrics.baselineBeforeTarget=false;},'POLICY_METRIC_BASELINE'],
    ['target already set',(p)=>{p.metrics.targetStatus='set';},'POLICY_METRIC_BASELINE'],
    ['missing baseline policy',(p)=>{delete p.metrics.baselinePolicy;},'POLICY_METRIC_BASELINE'],
    ['missing metric with latency percentile contract',(p)=>{p.metrics.required=p.metrics.required.filter((m)=>m.id!=='latency-percentiles');},'POLICY_METRIC_IDS'],
    ['missing memory metric',(p)=>{p.metrics.required=p.metrics.required.filter((m)=>m.id!=='memory-usage');},'POLICY_METRIC_IDS'],
    ['missing CPU metric',(p)=>{p.metrics.required=p.metrics.required.filter((m)=>m.id!=='cpu-usage');},'POLICY_METRIC_IDS'],
    ['missing error rate metric',(p)=>{p.metrics.required=p.metrics.required.filter((m)=>m.id!=='error-rate');},'POLICY_METRIC_IDS'],
    ['missing semantic type',(p)=>{p.reader.contentTypes.pop();},'POLICY_READER_TYPES'],
    ['duplicate semantic type',(p)=>{p.reader.contentTypes[1]=p.reader.contentTypes[0];},'POLICY_READER_TYPES'],
    ['extra semantic type',(p)=>{p.reader.contentTypes.push('other');},'POLICY_READER_TYPES'],
    ['missing BiDi rule',(p)=>{p.reader.bidiRules.pop();},'POLICY_BIDI_RULES'],
    ['duplicate BiDi rule',(p)=>{p.reader.bidiRules[1]=p.reader.bidiRules[0];},'POLICY_BIDI_RULES'],
    ['extra BiDi rule',(p)=>{p.reader.bidiRules.push('infer direction from first character');},'POLICY_BIDI_RULES'],
    ['wrong core mastery floor',(p)=>{p.final.masteryFloors.core='L2';},'POLICY_FINAL_FLOORS'],
    ['missing architecture mastery floor',(p)=>{delete p.final.masteryFloors.architecture;},'POLICY_FINAL_FLOORS'],
    ['wrong security mastery floor',(p)=>{p.final.masteryFloors.security='L3';},'POLICY_FINAL_FLOORS'],
    ['wrong reliability mastery floor',(p)=>{p.final.masteryFloors.reliability='L3';},'POLICY_FINAL_FLOORS'],
    ['wrong system design mastery floor',(p)=>{p.final.masteryFloors.systemDesign='L3';},'POLICY_FINAL_FLOORS'],
    ['extra mastery floor',(p)=>{p.final.masteryFloors.extra='L4';},'POLICY_FINAL_FLOORS'],
    ['aggregate below floor',(p)=>{p.final.minimumAggregateScore=69;},'POLICY_FINAL_CRITERIA'],
    ['critical failures allowed',(p)=>{p.final.criticalFailuresAllowed=1;},'POLICY_FINAL_CRITERIA'],
    ['aggregate compensates for failed criterion',(p)=>{p.final.aggregateCannotCompensateForFailedCriterion=false;},'POLICY_FINAL_CRITERIA'],
    ['missing per-concept evidence field',(p)=>{p.final.requiredPerConceptEvidence.pop();},'POLICY_FINAL_EVIDENCE'],
    ['missing evidence means pass',(p)=>{p.final.missingEvidenceResult='pass';},'POLICY_FINAL_EVIDENCE'],
    ['missing L5 independent review',(p)=>{p.final.L5Requires=['architecture defense'];},'POLICY_FINAL_L5'],
    ['missing L5 architecture defense',(p)=>{p.final.L5Requires=['independent review'];},'POLICY_FINAL_L5'],
    ['diagnostic marked accepted',(p)=>{p.diagnostic.status='accepted';},'POLICY'],
    ['final contract status missing',(p)=>{delete p.final.status;},'POLICY'],
  ])('rejects policy mutation: %s',(_,mutate,code)=>{
    const bundle=sample();
    mutate(bundle['planning-policy']);
    expectIssue(bundle,code);
  });
  it('requires all ten rights source lines even when the declared denominator omits them',()=>{
    const bundle=sample();
    bundle['scope-coverage'].coverage=bundle['scope-coverage'].coverage.filter((row)=>row.sourceLine<807);
    bundle['scope-coverage'].expectedTopicLines=bundle['scope-coverage'].expectedTopicLines.filter((line)=>line<807);
    bundle['requirement-teaching-bindings'].bindings=bundle['requirement-teaching-bindings'].bindings.filter((row)=>row.sourceLine<807);
    const report=expectIssue(bundle,'TOPIC_DENOMINATOR');
    expect(report.counts.sourceTopics).toBe(395);
    for(let line=807;line<=816;line++) {
      expect(report.issues).toEqual(expect.arrayContaining([
        expect.objectContaining({code:'UNMAPPED_TOPIC',path:`source:${line}`}),
        expect.objectContaining({code:'MISSING_BINDING',path:`source:${line}`}),
      ]));
    }
  });
  it('accepts direct teaching lessons as well as transitive hard prerequisites',()=>{
    const bundle=sample();
    expect(validatePlanning(bundle).issues).toEqual([]);
    bundle.projects.projects[0].prerequisiteLessonIds=['L-final'];
    // L-final -> L-application -> L-foundation, where the applied concept is taught.
    expect(validatePlanning(bundle).issues).toEqual([]);
  });
  it('does not treat a related or recommended lesson as a hard prerequisite',()=>{
    const bundle=sample();
    bundle.projects.projects[0].prerequisiteLessonIds=['L-unrelated'];
    bundle.lessons.lessons[3].recommendedPrerequisiteLessonIds=['L-foundation'];
    bundle.lessons.lessons[3].relatedLessonIds=['L-foundation'];
    expectIssue(bundle,'PROJECT_TEACHING_PREREQUISITE');
  });
  it('handles a hard prerequisite cycle without hanging or accepting it',()=>{
    const bundle=sample();
    bundle.lessons.lessons[0].prerequisiteLessonIds=['L-final'];
    expectIssue(bundle,'LESSON_CYCLE');
  });
  it('rejects disconnected cycles whose closure lacks the applied teaching lesson',()=>{
    const bundle=sample();
    bundle.lessons.lessons[2].prerequisiteLessonIds=['L-unrelated'];
    bundle.lessons.lessons[3].prerequisiteLessonIds=['L-final'];
    bundle.projects.projects[0].prerequisiteLessonIds=['L-final'];
    const report=expectIssue(bundle,'LESSON_CYCLE');
    expect(report.issues).toEqual(expect.arrayContaining([expect.objectContaining({code:'PROJECT_TEACHING_PREREQUISITE'})]));
  });
  it.each([
    ['missing topic',(b)=>{b['scope-coverage'].coverage.shift();},'UNMAPPED_TOPIC'],
    ['duplicate coverage line',(b)=>{b['scope-coverage'].coverage.push({...b['scope-coverage'].coverage[0]});},'DUPLICATE_COVERAGE'],
    ['forged coverage quote',(b)=>{b['scope-coverage'].coverage[0].sourceTopic='forged quote';},'SOURCE_TOPIC'],
    ['forged concept quote',(b)=>{b.concepts.concepts[0].sourceTopic='forged quote';},'SOURCE_TOPIC'],
    ['coordinated forged quotes',(b)=>{b.concepts.concepts[0].sourceTopic=b['scope-coverage'].coverage[0].sourceTopic='forged quote';},'SOURCE_TOPIC'],
    ['quote with unnormalized punctuation',(b)=>{b['scope-coverage'].coverage.find((row)=>row.sourceLine===807).sourceTopic+='.';},'SOURCE_TOPIC'],
    ['non-topic source line',(b)=>{b['scope-coverage'].coverage[0].sourceLine=818;},'SOURCE_LINE'],
    ['coverage concept mismatch',(b)=>{b['scope-coverage'].coverage[0].conceptId=b.concepts.concepts[1].id;},'COVERAGE_MISMATCH'],
    ['coverage lesson mismatch',(b)=>{b['scope-coverage'].coverage[0].lessonId='L-final';},'COVERAGE_MISMATCH'],
    ['coverage exercise mismatch',(b)=>{b['scope-coverage'].coverage[0].exerciseId=b.exercises.exercises[1].id;},'COVERAGE_BINDING_MISMATCH'],
    ['coverage assessment mismatch',(b)=>{b['scope-coverage'].coverage[0].assessmentId=b.assessments.assessments[1].id;},'COVERAGE_MISMATCH'],
    ['wrong binding reference',(b)=>{b['requirement-teaching-bindings'].bindings[0].lessonId='missing';},'BINDING_REFERENCE'],
    ['binding with existing wrong lesson',(b)=>{b['requirement-teaching-bindings'].bindings[0].lessonId='L-final';},'BINDING_MISMATCH'],
    ['binding with existing wrong concept',(b)=>{b['requirement-teaching-bindings'].bindings[0].conceptId=b.concepts.concepts[1].id;},'COVERAGE_BINDING_MISMATCH'],
    ['duplicate binding',(b)=>{b['requirement-teaching-bindings'].bindings.push({...b['requirement-teaching-bindings'].bindings[0]});},'DUPLICATE_BINDING'],
    ['missing binding',(b)=>{b['requirement-teaching-bindings'].bindings.pop();},'MISSING_BINDING'],
    ['wrong source ID',(b)=>{b['requirement-teaching-bindings'].bindings[0].requirementId='SRC-L9999';},'SOURCE_ID'],
    ['missing project prerequisites',(b)=>{delete b.projects.projects[0].prerequisiteLessonIds;},'PROJECT_PREREQUISITE'],
    ['empty project prerequisites',(b)=>{b.projects.projects[0].prerequisiteLessonIds=[];},'PROJECT_PREREQUISITE'],
    ['unknown project prerequisite',(b)=>{b.projects.projects[0].prerequisiteLessonIds=['L-missing'];},'PROJECT_PREREQUISITE'],
    ['insufficient project prerequisite',(b)=>{b.projects.projects[0].prerequisiteLessonIds=['L-unrelated'];},'PROJECT_TEACHING_PREREQUISITE'],
    ['missing transitive lesson',(b)=>{b.lessons.lessons[1].prerequisiteLessonIds=['L-missing'];},'LESSON_PREREQUISITE'],
    ['broken transitive prerequisite chain',(b)=>{b.lessons.lessons[1].prerequisiteLessonIds=[];},'PROJECT_TEACHING_PREREQUISITE'],
    ['missing teaching lesson',(b)=>{b.lessons.lessons[0].conceptIds.shift();},'CONCEPT_TEACHING'],
    ['unreciprocated concept application',(b)=>{b.projects.projects[0].conceptIds=[];},'PROJECT_APPLICATION'],
    ['malformed project concepts',(b)=>{b.projects.projects[0].conceptIds={};},'PROJECT_CONCEPT'],
    ['malformed concept applications',(b)=>{b.concepts.concepts[0].projectIds={};},'PROJECT_REFERENCE'],
    ['unreciprocated project application',(b)=>{b.concepts.concepts[0].projectIds.shift();},'PROJECT_APPLICATION'],
    ['unknown applied concept',(b)=>{b.projects.projects[0].conceptIds.push('C-missing');},'PROJECT_CONCEPT'],
    ['binding project mismatch',(b)=>{b['requirement-teaching-bindings'].bindings[0].projectIds=['P-E'];},'BINDING_PROJECT_MISMATCH'],
    ['exercise concept mismatch',(b)=>{b.exercises.exercises[0].conceptId=b.concepts.concepts[1].id;},'CONCEPT_CONTRACT'],
    ['assessment concept mismatch',(b)=>{b.assessments.assessments[0].conceptId=b.concepts.concepts[1].id;},'CONCEPT_CONTRACT'],
    ['missing exercise input',(b)=>{delete b.exercises.exercises[0].inputSpec;},'EXERCISE_FIELD'],
    ['blank exercise artifact',(b)=>{b.exercises.exercises[0].expectedArtifact='  ';},'EXERCISE_FIELD'],
    ['nonstring exercise input',(b)=>{b.exercises.exercises[0].inputSpec={};},'EXERCISE_FIELD'],
    ['blank assessment task',(b)=>{b.assessments.assessments[0].taskSpec='\t';},'ASSESSMENT_TASK'],
    ['missing rubric',(b)=>{delete b.assessments.assessments[0].rubric;},'ASSESSMENT_RUBRIC'],
    ['empty rubric',(b)=>{b.assessments.assessments[0].rubric=[];},'ASSESSMENT_RUBRIC'],
    ['malformed rubric entry',(b)=>{b.assessments.assessments[0].rubric[0]=null;},'ASSESSMENT_RUBRIC'],
    ['blank rubric criterion',(b)=>{b.assessments.assessments[0].rubric[0].criterion=' ';},'ASSESSMENT_RUBRIC'],
    ['nonnumeric rubric weight',(b)=>{b.assessments.assessments[0].rubric[0].weight='60';},'ASSESSMENT_RUBRIC'],
    ['nonfinite rubric weight',(b)=>{b.assessments.assessments[0].rubric[0].weight=Infinity;},'ASSESSMENT_RUBRIC'],
    ['wrong rubric total',(b)=>{b.assessments.assessments[0].rubric[0].weight=59;},'ASSESSMENT_RUBRIC'],
    ['zero rubric weight despite total 100',(b)=>{b.assessments.assessments[0].rubric[0].weight=0;b.assessments.assessments[0].rubric[1].weight=100;},'ASSESSMENT_RUBRIC'],
    ['negative rubric weight despite total 100',(b)=>{b.assessments.assessments[0].rubric[0].weight=-10;b.assessments.assessments[0].rubric[1].weight=110;},'ASSESSMENT_RUBRIC'],
    ['missing critical failures',(b)=>{delete b.assessments.assessments[0].criticalFailures;},'ASSESSMENT_CRITICAL_FAILURES'],
    ['empty critical failures',(b)=>{b.assessments.assessments[0].criticalFailures=[];},'ASSESSMENT_CRITICAL_FAILURES'],
    ['blank critical failure',(b)=>{b.assessments.assessments[0].criticalFailures=[' '];},'ASSESSMENT_CRITICAL_FAILURES'],
    ['missing evidence contract',(b)=>{delete b.assessments.assessments[0].evidenceContract;},'ASSESSMENT_EVIDENCE'],
    ['self-report treated as execution',(b)=>{b.assessments.assessments[0].evidenceContract.selfReport='verified';},'ASSESSMENT_EVIDENCE'],
    ['incomplete execution evidence',(b)=>{b.assessments.assessments[0].evidenceContract.localExecution='output';},'ASSESSMENT_EVIDENCE'],
    ['forged independent review',(b)=>{b.assessments.assessments[0].evidenceContract.independentReview='accepted';},'ASSESSMENT_EVIDENCE'],
    ['forged identity guarantee',(b)=>{b.assessments.assessments[0].evidenceContract.identityGuarantee=true;},'ASSESSMENT_EVIDENCE'],
    ['missing identity limitation',(b)=>{delete b.assessments.assessments[0].evidenceContract.identityGuarantee;},'ASSESSMENT_EVIDENCE'],
    ['forged exercise status',(b)=>{b.exercises.exercises[0].status='accepted';},'EXERCISE_STATUS'],
    ['forged assessment status',(b)=>{b.assessments.assessments[0].reviewStatus='accepted';},'ASSESSMENT_STATUS'],
    ['forged acceptance',(b)=>{b['requirement-teaching-bindings'].bindings[0].status='accepted';},'UNSUPPORTED_ACCEPTANCE'],
    ['missing lab',(b)=>{b['lab-catalog'].labs.pop();},'MISSING_LAB_SCENARIO'],
    ['missing reset',(b)=>{b['lab-catalog'].labs[0].resetMethod='';},'LAB_FIELD'],
    ['wrong source hash',(b)=>{b['scope-coverage'].sourceHash='fake';},'SOURCE_HASH'],
    ['alias drift',(b)=>{b['legacy-id-map'].aliases[0].replacementConceptIds=['missing'];},'ALIAS_REFERENCE'],
    ['schema version',(b)=>{b['planning-policy'].schemaVersion=7;},'SCHEMA_VERSION'],
  ])('rejects %s',(_,mutate,code)=>{
    const bundle=sample();
    mutate(bundle);
    expectIssue(bundle,code);
  });
});
