(()=>{
const steps=window.KitRescueGuide,$=id=>document.getElementById(id),li=[];
for(let i=0;i<steps.length;i++){let item=document.createElement("li"),a=document.createElement("a");a.textContent=steps[i][0];a.href="#step-"+(i+1);li.push(a);item.append(a);$("step-list").append(item);}
function render(focus){const m=location.hash.match(/^#step-(\d+)$/),n=m?Math.min(12,Math.max(1,Number(m[1]))):1,s=steps[n-1],file="shots/"+String(n).padStart(2,"0")+".webp";
 $("number").textContent="STEP "+n+" / "+steps.length;$("step-title").textContent=s[0];$("do").textContent=s[1];$("look").textContent=s[2];$("why").textContent=s[3];$("caption").textContent=s[4]+" Select the picture to enlarge.";$("snippet").hidden=!s[5];$("snippet").textContent=s[5]||"";$("shot").src=file;$("shot").alt=s[4];$("large").src=file;$("large").alt=s[4];
 $("prev").href="#step-"+Math.max(1,n-1);$("prev").hidden=n===1;$("next-step").href=n===12?"index.html":"#step-"+(n+1);$("next-step").textContent=n===12?"Play the game →":"Next step →";li.forEach((a,i)=>{if(i===n-1)a.setAttribute("aria-current","step");else a.removeAttribute("aria-current");});if(focus){$("step-title").focus({preventScroll:true});$("guide-body").scrollIntoView({block:"start"});}}
window.addEventListener("hashchange",()=>render(true));$("open-image").onclick=()=>$("zoom").showModal();$("close-image").onclick=()=>$("zoom").close();$("zoom").onclick=e=>{if(e.target===$("zoom"))$("zoom").close();};render(false);
})();
