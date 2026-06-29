let selectedBatch = 'All';
const defaultMembers = [
  {no:1,name:'Basha',batch:'Senior Batch',role:'President',mobile:'9876543210'},
  {no:2,name:'Mustafa',batch:'Senior Batch',role:'Secretary',mobile:'9876543211'},
  {no:3,name:'Bujji Moulasa',batch:'Senior Batch',role:'Treasurer',mobile:'9876543212'},
  {no:4,name:'Bujji Police',batch:'Senior Batch',role:'Member',mobile:'9876543213'},
  {no:5,name:'Rafi',batch:'Brilliant Boys',role:'Member',mobile:'9876543214'},
  {no:6,name:'Goush',batch:'Brilliant Boys',role:'Member',mobile:'9876543215'},
  {no:7,name:'johny',batch:'KGN Youth',role:'Member',mobile:'9876543218'},
  {no:8,name:'Baseer',batch:'KGN Youth',role:'Member',mobile:'9876543219'},
  {no:9,name:'Jafar',batch:'Mini Youth',role:'Member',mobile:'9876543222'},
  {no:10,name:'Tajuddin',batch:'Mini Youth',role:'Member',mobile:'9876543223'}
];
const defaultNotices = [
  {title:'Welcome to Tara Youth Association',text:'Official website launched for members, tournaments, notices and community updates.'},
  {title:'Member Data Update',text:'Batch leaders can collect member names, mobile numbers and roles for website update.'}
];
function getMembers(){return JSON.parse(localStorage.getItem('tyaMembers'))||defaultMembers}
function saveMembers(list){localStorage.setItem('tyaMembers',JSON.stringify(list))}
function getNotices(){return JSON.parse(localStorage.getItem('tyaNotices'))||defaultNotices}
function saveNotices(list){localStorage.setItem('tyaNotices',JSON.stringify(list))}
function toggleMenu(){document.getElementById('navLinks')?.classList.toggle('show')}
function setBatch(batch){selectedBatch=batch;document.querySelectorAll('.filters button').forEach(b=>b.classList.toggle('active',b.textContent===batch));renderMembers()}
function renderMembers(){const table=document.getElementById('memberTable');if(!table)return;const search=(document.getElementById('searchInput')?.value||'').toLowerCase();let list=getMembers().filter(m=>(selectedBatch==='All'||m.batch===selectedBatch)&&m.name.toLowerCase().includes(search));table.innerHTML=list.map((m,i)=>`<tr><td>${i+1}</td><td>${m.name}</td><td>${m.batch}</td><td>${m.role}</td><td>${m.mobile}</td></tr>`).join('')||'<tr><td colspan="5">No members found</td></tr>'}
function renderNotices(){const box=document.getElementById('noticeList');if(!box)return;box.innerHTML=getNotices().map(n=>`<div class="notice"><h3>${n.title}</h3><p>${n.text}</p></div>`).join('')}
function addMember(e){e.preventDefault();let list=getMembers();list.push({no:list.length+1,name:mName.value,batch:mBatch.value,role:mRole.value,mobile:mMobile.value});saveMembers(list);alert('Member added successfully');e.target.reset()}
function addNotice(e){e.preventDefault();let list=getNotices();list.unshift({title:noticeTitle.value,text:noticeText.value});saveNotices(list);alert('Notice added successfully');e.target.reset()}
renderMembers();renderNotices();
