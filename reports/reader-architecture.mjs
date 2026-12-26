// Rebuild the bounded audit with `node reports/reader-architecture.mjs` after generation.
// Review notes are judgments, not keyword scores. Stop rather than replay them on different contracts.
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {resolve} from 'node:path';

// [task/capability, input and decision rule, artifact to inspect, L4 rejection or transfer probe, caveat]
const review = {
  319:['Separate field extraction from copying a page','Use numbered raw rows and the rendered list; exclude menu numbers and preserve an absent price.','Map the item or offer, seller and currency back to the supplied row.','A page copy fails even with all numbers; demand two outputs from one source and a counterexample.','Raw and display cards now explicit; check offer identity in the future packet.'],
  320:['Classify overlapping extraction, crawling and indexing operations','Compare web titles, link discovery, word index and an offline column; replace discovery with direct file input.','Label each stage with input, output and reason, then draw both chains.','Reject mutually exclusive labels and any inferred traversal without discovery.','Distinguish being handed titles from selecting a column in the unseen file variant.'],
  321:['Turn a consumer need into a unit, freshness and cost test','Daily procurement and historical research compete for one source check. Missing package size cannot be guessed.','Compare two needs, units, coverage, cost and the condition for revisiting the choice.','Reject stale daily decisions and claims of trends from one snapshot; require a defended reduction or deferral.','The supplied budget is local, not a universal value threshold.'],
  322:['Separate technical visibility, data quality and permission for each action','Partial availability and a two-page grant vary independently; an expired or conflicting grant stops the affected action.','Record both axes, excluded data, uncertainty, responsible party and question.','Reverse technical and legal constraints; resolving one must not silently resolve the other.','Supply dates and escalation roles on the final cards; no real legal finding.'],
  323:['Trace stage responsibilities and failure propagation','Two valid records do not prove persistence without a receipt; split the review and storage paths.','Draw the branches and compare direct processing with permitted input retention.','Reject a success assertion based on only one branch or retention despite a ban.','The two retention constraints must stay separate scenarios.'],
  324:['Separate format, delivery route, display and field origin','Look-alike displays differ in initial price and observed data linkage. An unlinked card proves no origin.','Classify HTML, JSON, dynamic display and CSV and attach field-level evidence.','Require an unknown result for the missing link and correction of the appearance heuristic.','No actual browser behavior is established by the cards.'],
  325:['Choose a sufficient authorized method before optimizing cost','Direct for A, official file for B; removing the unit changes B to interaction, revocation to stop.','Compare field, grant, cost and rejection reason for each option.','Reject cheap incomplete or unauthorized options; defend the change on new evidence.','The separate API-only case is now explicit so it cannot undercut the no-option case.'],
  326:['Reopen affected lifecycle stages after a semantic change','Compare a cosmetic title with a switch from unit to package price, then a historical reporting requirement.','Map stage output, owner, approval evidence, affected tests and feedback loop.','Reject delivery after expiry or untested changes; distinguish plans from checked outcomes.','The post-delivery change is simulated; there is no deployment evidence.'],
  327:['Distinguish one successful run from a supported recurring service','Compare one-off and weekly needs, partial storage and possible duplicates on resumption.','Inspect the gap/owner/action grid, three run statuses and release decisions.','Missing receipt and missing owner require different corrections; reject unqualified readiness.','A recovery proposal is not proof of recovery.'],
  328:['Limit fields by purpose, role, linkage and retention across copies','Only product and price may feed the aggregate. Separate allowed tables do not license an identifying join.','Inventory field, purpose, viewer, deadline, copies, owner and escalation.','Reject collection first and removal of names later; change the role or deadline and recompute.','Seven days is a card policy, not a general legal rule.'],
  807:['Validate authority, time, revocation and scope independently of visibility','At day four G1 permits reading, G2 lacks authority, G3 was revoked. Unknown issuer or unresolved conflict stops use.','Classify each activity by grant, issuer, scope, dates, revocation and cited clause.','Reject an invalid grant even with a positive technical observation or REP decision.','Treat the three grants as separate trials; delegation precedence needs an explicit card.'],
  808:['Intersect effective terms with a separate access grant','Day four now has a single version boundary. Day five permits internal reading, not republication.','Compare clause, effective group/date, grant, conflict and referral.','Reject superseded terms, invented precedence or a real-world legal verdict.','The final group-specific variant must specify acceptance evidence or permit uncertainty.'],
  809:['Evaluate the local REP subset separately from authorization','Merge exact groups, use the wildcard only as fallback and compare case-sensitive ASCII prefixes. /private/x has permission but a deny; /other has the converse.','Record group, matching rules, lengths, winner, grant and final paper decision.','Reject conflation or unsupported retrieval claims. Require both approvals for a positive decision.','Independent grant cards and final stop rule added. No network retrieval or full RFC conformance reviewed.'],
  810:['Identify direct and linked identifiers and minimize by purpose','The example now supplies time as well as location. Keep category/count only and suppress groups smaller than five.','Classify fields and combinations and show the proposed minimal output.','Reject unnecessary collection and claims that suppression proves anonymity; change the join structure.','The local group threshold is not a privacy guarantee.'],
  811:['Trace who may grant rights to each asset','H hosts; P may authorize the text, Q the image. Unknown provenance requires escalation.','Map asset, infrastructure owner, rights chain, allowed use, attribution and limits.','Reject host approval as authority for third-party export; justify a composite case.','A packet is not evidence of real ownership.'],
  812:['Distinguish reading, copying, adaptation and publication from technical access','C1 permits one attributed internal copy; C2 and C3 limit adaptation and third-party use. Undefined translation needs review.','Cross asset, act, count, audience, clause and uncertainty.','Reject a second copy or attribution-only exception; reassess for a changed audience.','No implicit legal exception follows from a silent clause.'],
  813:['Apply a field-by-role control across the data flow','L1 exposes note, E1 exposes raw data and backup now explicitly inherits the faulty export grant.','Trace transfer, storage, logs, export and backup, repair access and rewrite a payload-free log.','Reject a remaining leak or claims that a label proves protection; vary inheritance or a secondary path.','Evidence of non-disclosure is limited to the supplied rows.'],
  814:['Compute the earlier deletion trigger and distinguish blocking from removal','Block at day three; retained export at four fails; restricted backup at five is pending, at ten fails. Reapply deletion before restore use.','Plot deadlines and states per store, escalation and the restore check.','Reject complete deletion with an unknown copy or exposure on restore.','A missing deletion receipt is not a physical erasure guarantee.'],
  815:['Count accepted starts under shared and endpoint limits independently of in-flight work','Fixed admits the fourth start at ten, sliding waits until eighteen. A third A at 9.5 hits its own cap. A/B/A at 1/2/3 saturates the account despite zero in flight at four.','Two timelines with before/after counts, rejection limit, earliest start and wait plus an in-flight table.','Reject freeing rate quota on finish or splitting by token. Change simultaneous ordering or cap scope.','Endpoint order and finish times are now explicit; the arithmetic is local, not a scheduler test.'],
  816:['Intersect endpoint, operation, data, account, scope and independent authorization','The fake read card allows only public X items. Export stays denied even if a card adds the export scope.','Record required versus held scopes, grant, decision and narrow correction per operation.','Reject cross-account, expired or export use and any real credentials or request.','Bounded substitute: a paper policy table, not a live local API or proof of runtime enforcement.'],
};

// For each target the ten cells, in source order 319..328, answer what happens
// without a direct prerequisite. A leading ! denotes a blocking capability.
const removal = {
  807:[
    'Activities and paths are given; no page-to-record conversion is needed.',
    'The grant names the activity; no operation chain needs classifying.',
    'Issuer and revocation decide G2/G3 irrespective of economic utility.',
    '!Without separating visibility from grant scope, the false public-page approval cannot be diagnosed.',
    'Grant validity can be decided before any parse or persistence stage exists.',
    'The grant identifies the resource; no display-to-origin inference is required.',
    'No choice between a file and a browser can establish authority.',
    'An expiry date on the grant suffices; project delivery milestones add no condition.',
    'One access decision does not depend on proving repeatable service.',
    'Read versus export is settled by the grant; personal-field linkage and copy deletion are not examined.',
  ],
  808:[
    'The text supplies the two acts; no field extraction is required to compare clauses.',
    'Reading and republication are policy acts, not a crawl/index classification.',
    'The audience is specified rather than derived from an economic use case.',
    '807 already carries the visibility-versus-grant distinction into the terms comparison.',
    'An effective clause can be selected without tracing storage failures.',
    'The versions and group are named; their delivery format is immaterial.',
    'The choice is between compliance and referral, not competing acquisition methods.',
    'A terms effective-date boundary is given; no schema change loop must be designed.',
    'Terms constrain one-off and recurring uses alike; service readiness is not tested.',
    'The publication veto follows from the clause, not a privacy or retention inventory.',
  ],
  809:[
    'Agent and path cards are already supplied; there is no page to transform.',
    'REP operates on supplied paths; neither discovering links nor classifying a crawler is required.',
    'The winning prefix does not depend on consumer freshness or cost.',
    '807 supplies independent grant review; a second direct visibility check adds no capability.',
    'Selecting a winning rule needs no extraction pipeline or storage receipt.',
    'The exercise gives normalized ASCII path cards and excludes retrieval and rendering.',
    'The manual subset fixes the method; no choice among file, API and interaction is scored.',
    'There is no project lifecycle or deployment to revisit when a rule changes.',
    'Prefix matching applies to a single case without recurring-service recovery.',
    'No personal record is joined or retained; the separate grant comes through 807.',
  ],
  810:[
    'The records already exist. The decision is which fields to omit, not how to extract them.',
    'A cross-record linkage can be detected without naming crawl or indexing operations.',
    'P specifies the only purpose and allowed aggregate; no business value analysis is needed.',
    '328 already carries the distinction between public visibility and allowed use.',
    'The field and join tables suffice without modeling parse and storage stages.',
    'Linkage uses the given relation, not inference about source format or display.',
    'Changing acquisition methods cannot decide the group suppression rule.',
    'The decision concerns this release, not a project change-management cycle.',
    'A single aggregate can expose a person; service readiness is irrelevant.',
    '!Without purpose minimization and the counterexample to removing names, time plus location can be misclassified as harmless.',
  ],
  811:[
    'Text and image are labeled assets. No extraction unit needs deriving.',
    'Hosting versus licensing is not the distinction between crawling and indexing.',
    'The requested redistribution is specified; its financial value grants no authority.',
    '807 already supplies the authority check needed to reject hosting as permission.',
    'The chain is a delegation of rights, not an input-to-storage pipeline.',
    'The rights table states the claimant; a display-origin trace would not establish ownership.',
    'Switching the acquisition method cannot supply a missing third-party grant.',
    'The chain of claimants is supplied, not reconstructed from project stages.',
    'The rights holder differs from an incident owner, even for a prototype.',
    'Permission to publish an image depends on the rights chain, not a retention deadline.',
  ],
  812:[
    'The copy and adaptation requests are described, not extracted from content.',
    'The four acts are license terms, not the four processing operations.',
    'The packet states audience and count; no consumer cost trade-off determines C1.',
    '!Without separating access from permission per act, reading or attribution can incorrectly license a second copy.',
    'Permitted copy count comes from C1, not from modeling persistence stages.',
    'The asset and clause are identified; no rendering or provenance inference is needed.',
    'The decision is which uses are authorized, not which acquisition option is cheapest.',
    'Undefined adaptation calls for referral, not a schema change or release loop.',
    'The audience restriction applies even to one copy with no ongoing service.',
    'Counting copies under C1 requires no deletion schedule or personal-data linkage.',
  ],
  813:[
    'The sensitive fields are named; no scraping transformation must be inferred.',
    'Log, export and backup are given destinations, not crawl modalities to classify.',
    'The role card defines permitted views; no cost or freshness requirement must be elicited.',
    '328 already distinguishes visible from authorized fields when constructing the role matrix.',
    'The local flow lesson supplies transfer and backup arrows. Parsing, validation and persistence success are not being diagnosed.',
    'Exposure is shown by the actual log row, not inferred from a rendered data source.',
    'The test compares control choices, not acquisition channels.',
    'A leaked note is diagnosable on the given flow without project handoff analysis.',
    'A record-level visibility fault can be checked without a recurring service or run history.',
    '!Without matching role to allowed fields, inherited raw backup access can look as legitimate as aggregate access.',
  ],
  814:[
    'The record and its copies are inventoried already; extraction units are irrelevant.',
    'Deletion applies to every listed copy regardless of crawl/index classification.',
    'Expiry is specified by policy, not inferred from business freshness.',
    '328 already supplies permitted duration and responsibility; visibility is not the trigger.',
    'The store list and time cards are provided, so no parse-to-storage failure model is required.',
    'The copy inventory names stores; no field-origin inference is needed.',
    'Deleting a known export does not require deciding how to acquire new data.',
    'The timeline concerns a single record, not the project development lifecycle.',
    'An explicit restore rule is given; a production readiness gap analysis is not required.',
    '!Without tracking responsibility and deadlines across copies, removal of active data can conceal the export failure at day four.',
  ],
  815:[
    'Starts are supplied events; no extraction or output unit needs constructing.',
    'Counting starts is independent of whether work is crawling or indexing.',
    'Window width and caps are given, not derived from a business budget.',
    'The exercise computes admissible timing under fixed rules, not legal authorization.',
    'Start and finish are explicit markers; no pipeline stages must be inferred.',
    'Endpoints A and B are opaque labels, not data formats to identify.',
    'Both timing policies must be computed; selecting a data access method is unrelated.',
    'The clock is local to attempts and has no project delivery stages.',
    'Concurrency is defined by the event rows; recovery and on-call ownership do not enter the counts.',
    'Excluding an old start from a rate window is not personal-data deletion or retention.',
  ],
  816:[
    'The table supplies the data and action, so no field transformation is needed.',
    'The policy uses explicit read/update/export labels rather than scraping operation categories.',
    'The account policy applies independently of consumer value or source freshness.',
    '807 already checks validity and action scope before the API intersection.',
    'This is a paper decision before processing; no downstream persistence witness is needed.',
    'Endpoint and account are supplied; a displayed price is not used to infer an API.',
    'The API is fixed. Comparing its cost to a file or browser would not establish a grant.',
    'Expiry is a grant condition under 807, not an engineering delivery milestone.',
    'A single proposed operation can be rejected without modeling service maturity.',
    'Public versus restricted data is labeled by the table. No linkage inference, retention or copy inventory is needed.',
  ],
};

const root=resolve(import.meta.dirname,'..');
const sha=x=>createHash('sha256').update(x).digest('hex');
const hash=x=>sha(JSON.stringify(x));
const files={};
async function read(path) {
  const bytes=await readFile(resolve(root,path));
  files[path]=sha(bytes);
  return JSON.parse(bytes.toString('utf8'));
}
const data=async name=>read(`docs/curriculum/data/${name}.json`);
const {lessons}=await data('lessons'), {concepts}=await data('concepts'), {relations}=await data('concept-relations');
const {assessments}=await data('assessments'), {exercises}=await data('exercises'), {projects}=await data('projects');
const {bindings}=await data('requirement-teaching-bindings');
const history=await read('reports/semantic-audit-foundations.json');
const old=await read('reports/semantic-audit-prerequisites.json');
const index=rows=>{
  const byId=new Map(rows.map(x=>[x.id,x]));
  assert.equal(byId.size,rows.length);
  return byId;
};
const L=index(lessons), C=index(concepts), A=index(assessments), E=index(exercises), P=index(projects);
const batch=x=>/^[LCAE]-(orientation|rights)(-|$)/.test(x.id);
const snapshot=hash([lessons,concepts,assessments,exercises].map(rows=>rows.filter(batch)));
assert.equal(snapshot,'f9f483d0f4f71a438d4748781cc2cab88a14f0242924eeea9749bde0be8bade2','Manual evidence changed; redo semantic review.');
const baseline={snapshot:'E-016, prior to this change',hard:3636,total:4266,
  relationFileSha256:'953a4deb62bc2cd78698be61ba9c582e988245f9cb5ed1346f08cc130cc6d3c1',
  unaffectedRelations:'ea1b95e95bb10e0f809d1dab64d5f4b8bfba49f365605ff8223aae2d552b1540',
  lessonDependenciesAndMembership:'f29363b4382a490e540c0d0238b33746134465e3aa6aa75d0321524268b97178',
  projectFile:'e242b76fd224d71da84bf52286ea61abdda2183e034a785f3042e0d5503c3a38',
  orderedIdHashes:{lessons:'dd4baec2a3c8fc3a0a18996d11e997af9f99aef82d7e6c529b8b6861fe736961',concepts:'bd02844d44ec57e00de97cacf45bbb784a4f148f1c82357f192d1f9dbfb99576',exercises:'b61443bf654adf0648699951cb38c84b60fd571e5ab0db8f166f7819aacb1c76',assessments:'53d2dfa260dcc100b2073966c1b0376962bacad7e55721695b97d0461d8a4713',projects:'77896ebdefb2f8d460b3e1ec0fb25303be8cb85e6791d47c45e1409c4813469d'}};
for(const [key,rows] of Object.entries({lessons,concepts,exercises,assessments,projects})) assert.equal(hash(rows.map(x=>x.id)),baseline.orderedIdHashes[key]);
assert.equal(files['docs/curriculum/data/projects.json'],baseline.projectFile);
assert.equal(hash(lessons.map(x=>[x.id,x.prerequisiteLessonIds,x.conceptIds])),baseline.lessonDependenciesAndMembership);
const isManualEdge=r=>/^C-(orientation|rights)-/.test(r.to);
assert.equal(hash(relations.filter(r=>!isManualEdge(r))),baseline.unaffectedRelations);
const contracts=concepts.filter(batch).map(c=>{
  const a=A.get(c.assessmentId), e=E.get(c.exerciseId);
  const prior=history.records.find(r=>r.conceptId===c.id);
  const [task,input,artifact,rubric,limit]=review[c.sourceLine];
  const findings=prior.findings.map(f=>f.id);
  assert.deepEqual(findings,['TASK','INPUT','ARTIFACT','RUBRIC-MASTERY'].map(k=>`${c.id}-${k}`));
  assert.equal(prior.verdict,'defect');
  assert.equal(prior.assessmentId,a.id); assert.equal(prior.exerciseId,e.id);
  assert.equal(c.status,'planned'); assert.equal(e.status,'planned'); assert.equal(a.reviewStatus,'planned');
  assert.equal(c.masteryLevel,'L4'); assert.equal(a.targetLevel,'L4'); assert.equal(a.assessmentMode,'manual-only');
  assert.equal(a.rubric.reduce((sum,r)=>sum+r.weight,0),100);
  assert.deepEqual(bindings.find(b=>b.conceptId===c.id).acceptanceEvidence,[]);
  return {conceptId:c.id,exerciseId:e.id,assessmentId:a.id,sourceLine:c.sourceLine,priorVerdict:prior.verdict,
    status:'planned',review:'topic-specific evidence present in design; not independently adjudicated',
    findings:prior.findings.map((f,i)=>({id:f.id,requiredChange:f.requiredChange,assessment:[task,input,artifact,rubric][i]})),
    limit,evidence:{taskSpec:a.taskSpec,inputSpec:e.inputSpec,expectedArtifact:e.expectedArtifact,masteryCriteria:c.masteryCriteria,
      rubric:a.rubric,topicCriticalFailures:a.criticalFailures.slice(3),teachingPreparation:L.get(c.lessonId).manualTeaching.topicPreparation[c.sourceLine]}};
});
assert.equal(contracts.length,20);

// Only hard edges define reachability. A second immediate predecessor is a witness
// of transitive redundancy, not evidence that an instructional dependency is wrong.
function graph(rows,parents) {
  const closure=new Map();
  for(const row of rows) {
    const predecessors=parents(row);
    assert.equal(new Set(predecessors).size,predecessors.length);
    const ancestors=new Set(predecessors);
    for(const p of predecessors) {
      assert(closure.has(p),`Unknown or out-of-order prerequisite ${p} -> ${row.id}`);
      for(const id of closure.get(p)) ancestors.add(id);
    }
    closure.set(row.id,ancestors);
  }
  return closure;
}
const lessonGraph=graph(lessons,l=>l.prerequisiteLessonIds);
const hardGraph=graph(concepts,c=>c.prerequisites);
const hard=relations.filter(r=>r.type==='hard-prerequisite');
const applications=relations.filter(r=>r.type==='applied-in');
const key=r=>`${r.from} -> ${r.to}`;
const hardKeys=new Set(hard.map(key));
assert.equal(new Set(relations.map(r=>`${r.type}:${key(r)}`)).size,relations.length);
assert.deepEqual(concepts.flatMap(c=>c.prerequisites.map(from=>key({from,to:c.id}))).sort(),hard.map(key).sort());
assert.deepEqual(concepts.flatMap(c=>c.projectIds.map(to=>key({from:c.id,to}))).sort(),applications.map(key).sort());
assert.deepEqual(projects.flatMap(p=>p.conceptIds.map(from=>key({from,to:p.id}))).sort(),applications.map(key).sort());
assert.deepEqual(lessons.flatMap(l=>l.conceptIds).sort(),concepts.map(c=>c.id).sort());
for(const c of concepts) {
  assert(L.get(c.lessonId).conceptIds.includes(c.id));
  assert.equal(A.get(c.assessmentId).conceptId,c.id); assert.equal(E.get(c.exerciseId).conceptId,c.id);
  assert(/[a-z]/i.test(c.titleEn.replace(/\band\b/gi,'')));
}
const pairAudit=old.relations.filter(r=>r.from.startsWith('C-orientation-') && r.to.startsWith('C-rights-')).map(r=>{
  const {from,to}=r, source=C.get(from).sourceLine, target=C.get(to).sourceLine;
  const reason=removal[target][source-319], keep=reason.startsWith('!');
  assert.equal(keep,hardKeys.has(key(r)),key(r));
  const via=C.get(to).prerequisites.find(p=>hardGraph.get(p).has(from));
  if(keep) assert(!via);
  return {from,to,relationId:`hard-prerequisite:${key(r)}`,sourceCapability:review[source][0],targetOperation:review[target][0],
    targetOutput:review[target][2],verdict:keep?'necessary':'overconstraint',action:keep?'retain-direct':'remove-direct',
    removalEffect:reason.replace(/^!/,''),stillRequiredVia:via??null};
});
assert.equal(new Set(pairAudit.map(x=>x.relationId)).size,100);
const manualEdges=hard.filter(isManualEdge);
assert.equal(manualEdges.length,15);
const before=graph(concepts,c=>batch(c) ? (c.lessonId==='L-rights'?L.get('L-orientation').conceptIds:[]) : c.prerequisites);
const downstream=concepts.filter(c=>!batch(c) && [...before.get(c.id)].some(id=>id.startsWith('C-rights-')));
const changes=downstream.flatMap(c=>{
  const lost=[...before.get(c.id)].filter(id=>!hardGraph.get(c.id).has(id));
  const gained=[...hardGraph.get(c.id)].filter(id=>!before.get(c.id).has(id));
  return lost.length||gained.length?[{id:c.id,lost,gained}]:[];
});
const projectRows=projects.map(p=>{
  const available=new Set(p.prerequisiteLessonIds.flatMap(id=>[id,...lessonGraph.get(id)]));
  const missing=p.conceptIds.filter(id=>!available.has(C.get(id).lessonId));
  assert.equal(missing.length,0);
  return {projectId:p.id,entryLessons:p.prerequisiteLessonIds,availableLessonCount:available.size,applicationCount:p.conceptIds.length,missingTeachingLessons:missing};
});
const frequencies=new Map();
for(const r of relations) frequencies.set(r.rationale,(frequencies.get(r.rationale)??0)+1);
const edges=relations.map((r,i)=>{
  const {from,to,type}=r;
  assert(C.has(from) && (type==='applied-in'?P.has(to):C.has(to)) && r.rationale.trim());
  const via=type==='hard-prerequisite'?C.get(to).prerequisites.find(p=>hardGraph.get(p).has(from)):null;
  if(type==='hard-prerequisite') {
    const a=C.get(from).lessonId,b=C.get(to).lessonId;
    assert(a===b || lessonGraph.get(b).has(a));
    if(isManualEdge(r)) assert(!via);
  }
  return {index:i,from,to,type,review:isManualEdge(r)?'bounded-design-review':'needs-review',
    ...(via?{alsoVia:via}:{}),sameRationaleCount:frequencies.get(r.rationale)};
});
const lessonRows=lessons.map(l=>{
  const ids=l.conceptIds;
  const hardIn=edges.filter(r=>r.type==='hard-prerequisite' && ids.includes(r.to));
  const generic=ids.filter(id=>A.get(C.get(id).assessmentId).taskSpec.includes('بخش مورد داوری:'));
  const checks=l.teachingPlan.map(x=>x.split(':')[0]);
  assert.equal(checks.length,9);
  const inputs=l.prerequisiteLessonIds.map(from=>{
    const count=hardIn.filter(r=>C.get(r.from).lessonId===from).length;
    const via=l.prerequisiteLessonIds.find(other=>lessonGraph.get(other).has(from));
    return {from,directConceptEdges:count,fullProduct:count===L.get(from).conceptIds.length*ids.length,alsoVia:via??null,
      review:l.id==='L-rights'?'bounded-design-review':'needs-review'};
  });
  return {id:l.id,phase:l.phase,conceptIds:ids,lessonPrerequisites:inputs,ancestorLessons:lessonGraph.get(l.id).size,
    incomingHard:hardIn.length,transitiveAlternatives:hardIn.filter(r=>r.alsoVia).length,templateTaskIds:generic,
    ladder:batch(l)?'manual with topic preparation':l.teachingFocus?'nine steps plus specialist notes':'nine-step scaffold only',
    semanticReview:batch(l)?'bounded to manual contracts and incoming pairs':'needs-review'};
});
const otherLinks=relations.filter(r=>!['hard-prerequisite','applied-in'].includes(r.type));
// Simultaneously promote advanced dependencies on copies only, never related links.
const advanced=otherLinks.filter(r=>r.type==='advanced-dependency');
graph(concepts,c=>[...new Set([...c.prerequisites,...advanced.filter(r=>r.to===c.id).map(r=>r.from)])]);
graph(lessons,l=>[...new Set([...l.prerequisiteLessonIds,...advanced.filter(r=>C.get(r.to).lessonId===l.id).map(r=>C.get(r.from).lessonId)])]);
const lessonLinks=lessonRows.flatMap(l=>l.lessonPrerequisites);
const report={schemaVersion:1,reviewDate:'2026-12-23',gate1:'NOT ACCEPTED',scope:'Gate 1 teaching architecture, not Reader rendering, scientific acceptance, legal advice, working fixtures or learner mastery.',
  reproduce:'npm run generate:curriculum then node reports/reader-architecture.mjs',files,reviewedSnapshot:snapshot,baseline,
  method:[
    'Compare the four historical findings for each of 20 source topics with the task, input family, artifact, criteria, failure veto and transfer requirement. The prior snapshot is unchanged. Evidence is keyed by concept ID. The supplemental workbench is not one of the twenty.',
    'For each of 100 historical pairs remove the direct source skill while retaining local instruction, stated cards and other prerequisites. Necessary means a specific target judgment would fail in this design. Overconstraint means no additional direct lock is justified, not that related knowledge has no value. Relation IDs here are synthetic type/from/to keys because source relations have no ID field.',
    'Compare ID order, project file, lesson membership/dependencies and all relations outside the batch to pre-generation hashes. Reconstruct the earlier closure with the ten original orientation parents of every rights concept and no within-batch edges. Check every downstream ancestor set, not just direct consumers.',
    'Structural checks: ID uniqueness, endpoint and teaching references, reciprocal prerequisites and applications, nonblank rationales, topological order of all hard links and with the advanced link promoted in both graphs, and project access through hard lesson closure. Edge index is zero-based in the hashed relations file. alsoVia gives one alternative immediate predecessor; it is a review flag, not a deletion rule.',
  ],
  counts:{lessons:lessons.length,lessonLinks:lessonLinks.length,lessonLinksWithAlternative:lessonLinks.filter(r=>r.alsoVia).length,fullProductLessonLinks:lessonLinks.filter(r=>r.fullProduct).length,
    concepts:concepts.length,exercises:exercises.length,assessments:assessments.length,projects:projects.length,relations:relations.length,
    byType:Object.fromEntries(Object.entries(Object.groupBy(relations,r=>r.type)).map(([k,v])=>[k,v.length])),
    reviewedContracts:contracts.length,historicalFindingsCompared:contracts.flatMap(x=>x.findings).length,reviewedPairs:pairAudit.length,retainedDirect:pairAudit.filter(p=>p.action==='retain-direct').length,
    removedDirect:pairAudit.filter(p=>p.action==='remove-direct').length,removedButTransitive:pairAudit.filter(p=>p.stillRequiredVia).length,
    addedWithinLesson:manualEdges.filter(r=>C.get(r.from).lessonId===C.get(r.to).lessonId).length,hardOutsideBatch:hard.length-manualEdges.length,
    hardWithAlternative:edges.filter(r=>r.alsoVia).length,hardWithRepeatedReason:edges.filter(r=>r.type==='hard-prerequisite'&&r.sameRationaleCount>1).length,
    templateTasks:lessonRows.flatMap(l=>l.templateTaskIds).length,unreviewedLessons:lessons.filter(l=>!batch(l)).length},
  downstream:{consumers:downstream.length,consumerIds:downstream.map(c=>c.id),directConsumers:lessons.filter(l=>l.prerequisiteLessonIds.includes('L-rights')).map(l=>l.id),ancestorSetChanges:changes,
    applicationProjects:[...new Set(concepts.filter(batch).flatMap(c=>c.projectIds))],unchanged:'Project file, ordered IDs, lesson graph, membership and all relations not targeting the two reviewed lessons match the baseline digests.'},
  open:[
    'Lesson ordering is still coarse. L-rights follows L-orientation even though 815 is locally taught and independent in the concept DAG. L-workbench remains locked to all ten orientation topics despite the different local file/terminal task; its conceptual assessment type, broken-path case and L3 execution evidence still need review.',
    'Outside the batch, 3,532 inherited hard links plus four TS links still require pair-level review. Examples: narrowing 391 before generic identity 392; all rights topics before DNS; all browser-state topics before Playwright installation. A second path is not proof of irrelevance and an acyclic graph does not detect missing teaching.',
    'Check earlier use of networking concepts in L-node-network before L-net-transport and L-http-message. Validate package, CSV and safety preparation against actual first-use artifacts. Nine step labels do not demonstrate topic-specific teaching, execution or suitable depth.',
    'The template count uses the generator marker, not a quality score. 380 concepts have no fresh contract review here. No blanket claim about scientific accuracy, hidden prerequisites, source versions, independent review, grader agreement or transfer performance.',
    'All applied-in links are structurally reciprocal but substantive use is not proved. P-E inherits a broad teaching closure; its lone link for each reviewed topic needs per-topic acceptance evidence.',
    'Non-hard endpoint screen: 446 (HTTP/1.1) to 466 (Timeout) cites HTTP/2 and HTTP/3; 782 (Multilingual Pages) to 456 (Content Negotiation) cites Unicode decoding. 580 (JavaScript Evaluation) to 631 (Backpressure) cites browser resource budgets. All three look like first-topic proxies; recheck exact targets. 552 to 560 is a recommendation, not a hard dependency. No non-hard link was changed.',
    'The manual cases require new, separate learner packets without answer keys and independent grading. 816 is a paper exercise, not runtime validation. The generic evidence field describes execution metadata only if applicable; manual-only tasks explicitly do not require or prove execution. Historical verdicts are not closed and owner acceptance is absent.',
  ],contracts,pairAudit,manualEdges,lessonRows,projectRows,otherLinks,edges};
await writeFile(resolve(import.meta.dirname,'reader-architecture.json'),JSON.stringify(report,null,2)+'\n');
console.log(report.counts,report.downstream.consumers,'downstream consumers;',changes.length,'changed ancestor sets');
