/* Wikimedia discovery; no secret keys or generated URLs. */
async function discoverIcons(query) {
  const params = new URLSearchParams({action:"query",generator:"search",gsrsearch:query+" filetype:bitmap",gsrnamespace:"6",gsrlimit:"12",prop:"imageinfo",iiprop:"url|extmetadata|mime",iiurlwidth:"900",format:"json",origin:"*"});
  const response = await fetch("https://commons.wikimedia.org/w/api.php?"+params,{signal:AbortSignal.timeout(15000)});
  if(!response.ok) throw Error("Wikimedia unavailable");
  const data=await response.json();
  return Object.values(data.query?.pages||{}).flatMap(p=>{
    const i=p.imageinfo?.[0], m=i?.extmetadata||{};
    if(!i || !["image/jpeg","image/png","image/webp"].includes(i.mime)) return [];
    const url=i.thumburl||i.url, source=i.descriptionurl;
    if(!url?.startsWith("https://upload.wikimedia.org/") || !source?.startsWith("https://commons.wikimedia.org/")) return [];
    return [{title:p.title.replace(/^File:/,""),url,source,license:m.LicenseShortName?.value||"Άγνωστη άδεια",author:new DOMParser().parseFromString(m.Artist?.value||"","text/html").body.textContent}];
  });
}
function mountMuseum(host) {
  const form=document.createElement("form"), input=document.createElement("input"), button=document.createElement("button"), status=document.createElement("p"), results=document.createElement("div");
  input.value="Byzantine icon Sinai"; input.setAttribute("aria-label","Αναζήτηση έργων"); input.maxLength=100;
  button.textContent="Αναζήτηση εικόνων"; button.className="btn primary"; status.setAttribute("role","status"); results.className="museum-grid";
  form.append(input,button); host.append(form,status,results);
  form.onsubmit=async e=>{
    e.preventDefault(); button.disabled=true; status.textContent="Αναζήτηση…"; results.replaceChildren();
    try {
      const images=await discoverIcons(input.value.trim());
      status.textContent=images.length+" αποτελέσματα — ελέγξτε την πηγή πριν τη χρήση.";
      for(const item of images){
        const figure=document.createElement("figure"), img=document.createElement("img"), caption=document.createElement("figcaption"), link=document.createElement("a"), zoom=document.createElement("input"), viewport=document.createElement("div");
        img.src=item.url; img.alt=item.title; img.loading="lazy"; img.referrerPolicy="no-referrer";
        viewport.className="museum-viewport"; viewport.append(img);
        zoom.type="range"; zoom.min="100"; zoom.max="300"; zoom.value="100"; zoom.setAttribute("aria-label","Μεγέθυνση "+item.title); zoom.oninput=()=>{img.style.width=zoom.value+"%";img.style.maxWidth="none";};
        link.href=item.source; link.target="_blank"; link.rel="noopener noreferrer"; link.textContent="Πηγή και άδεια";
        caption.textContent=item.title+" · "+item.license+" · "+item.author+" "; caption.append(link); figure.append(viewport,zoom,caption); results.append(figure);
      }
    } catch {status.textContent="Δεν ήταν δυνατή η αναζήτηση. Δοκιμάστε ξανά ή χρησιμοποιήστε το αρχείο πηγών.";}
    finally {button.disabled=false;}
  };
}
document.addEventListener("DOMContentLoaded",()=>{const host=document.getElementById("museum"); if(host) mountMuseum(host);});
