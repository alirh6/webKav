import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root=resolve(import.meta.dirname,'..');
const npmCli=process.env.npm_execpath;
if(!npmCli) throw new Error('Use npm run verify so npm_execpath identifies the installed npm CLI.');
const commands=[
  ['typecheck',['run','typecheck']],
  ['tests',['test']],
  ['course-structure',['--silent','run','check:course','--','--json'],'course-check-current.json'],
  ['document-links',['--silent','run','check:links','--','--json'],'document-links-current.json'],
  ['planning-catalogs',['--silent','run','check:planning'],'planning-check-current.json'],
];
const report={startedAt:new Date().toISOString(),node:process.version,platform:process.platform,cwd:root,npmCli,results:[]};
function run(label,args) {
  return new Promise((done)=>{
    const startedAt=new Date().toISOString();
    let stdout='',stderr='';
    const child=spawn(process.execPath,[npmCli,...args],{cwd:root,shell:false,stdio:['ignore','pipe','pipe']});
    child.stdout.on('data',(data)=>{stdout+=data;process.stdout.write(data);});
    child.stderr.on('data',(data)=>{stderr+=data;process.stderr.write(data);});
    child.on('error',(error)=>{stderr+=error.message;});
    child.on('close',(code,signal)=>{
      const result={label,command:[process.execPath,npmCli,...args],startedAt,finishedAt:new Date().toISOString(),exitCode:code??1,signal,stdout,stderr};
      report.results.push(result);
      done(result.exitCode);
    });
  });
}
let failed=false;
for(const [label,args,snapshot] of commands) {
  console.log(`\n${label}`);
  const exitCode=await run(label,args);
  if(exitCode!==0) failed=true;
  if(snapshot) {
    try {
      const result=report.results.at(-1);
      const parsed=JSON.parse(result.stdout);
      await writeFile(resolve(root,'reports',snapshot),JSON.stringify(parsed,null,2)+'\n');
    } catch(error) {
      failed=true;
      report.results.at(-1).snapshotError=error.message;
      console.error(`Cannot save ${snapshot}: ${error.message}`);
    }
  }
}
report.finishedAt=new Date().toISOString();
report.ok=!failed;
report.scope='Executed local structural checks; no scientific, instructional, rendered Reader or mastery acceptance.';
await mkdir(resolve(root,'reports'),{recursive:true});
await writeFile(resolve(root,'reports/verification-latest.json'),JSON.stringify(report,null,2)+'\n');
process.exitCode=failed?1:0;
