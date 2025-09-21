 var mydata = JSON.parse(data);

 var finalHtml = '';

 for (let index = 0; index < mydata.length; index++) {
    const element = mydata[index];
    
    var itemHtml = ``;
    var contentHtml = '';

    if (element.content != "" && element.content != null && element.content.length > 0) {

        for (let i = 0; i < element.content.length; i++) {
            const contentElement = element.content[i];
            if (contentElement.type == 'list-item') {
                contentHtml += `<li>` + contentElement.value + `</li>`;
            } else if (contentElement.type == 'sub-list-item') {

                var subContentHtml = '';
                var subContentData = contentElement.value;

                for (let j = 0; j < subContentData.length; j++) {
                    const subContentElement = subContentData[j];
                    subContentHtml += `<li>` + subContentElement + `</li>`;
                }

                contentHtml += `<li>` 
                                + contentElement.title 
                                + `<ul>` + subContentHtml
                                // + contentElement.value.map(x => `<li>` + 123 + `</li>`)
                                + `</ul></li>`;
            }
        }
    }



    itemHtml = `<div class="accordion dynamic-accordion" id="guidesAccordion_` + element.id  + `">          
          <div class="accordion-item">
            <h2 class="accordion-header">
              <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#collapseJs_` + element.id + `">` + element.title + `</button>
            </h2>
            <div id="collapseJs_` + element.id + `" class="accordion-collapse collapse" data-bs-parent="#guidesAccordion_` + element.id + `">
              <div class="accordion-body">
                <ul> ` + contentHtml + `
                 
                </ul>
                <div class="mt-2">
                  <div class="snippet-card" data-aos="fade-up">
                    <div class="snippet-header">
                      <div>
                        <strong class="snippet-title">` + element.snippetTitle + `</strong>
                        <div class="small text-muted snippet-sub-title">` + element.snippetSubTitle + `</div>
                      </div>
                      <div class="snippet-actions">
                        <button class="btn btn-sm btn-outline-secondary me-1" onclick="copyCode('fetchExample_` + element.id + `')">Copy</button>
                        <button class="btn btn-sm btn-outline-primary" onclick="openModal('codeModal', document.getElementById('fetchExample_` + element.id + `').textContent)">Preview</button>
                      </div>
                    </div>
                    <pre class="language-js line-numbers"><code id="fetchExample_` + element.id + `">` + element.code_snippet + `</code></pre>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>`;

    finalHtml += itemHtml;
 }


document.getElementById("main").innerHTML = finalHtml;

//  document.getElementById("main").innerHTML = `<div class="accordion" id="guidesAccordion">          
//           <div class="accordion-item">
//             <h2 class="accordion-header">
//               <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#collapseJs">Create new Angular app</button>
//             </h2>
//             <div id="collapseJs" class="accordion-collapse collapse" data-bs-parent="#guidesAccordion">
//               <div class="accordion-body">
                
//                 <ul>
//                   <li>Creates a new Angular workspace and app.</li>
//                   <li>By default in Angular 18 → standalone setup.</li>
//                   <li>
//                     Options:
//                     <ul>
//                       <li><code class="singleLineCode">--standalone</code> → explicitly enforces standalone (default in v18).</li>
//                       <li><code class="singleLineCode">--routing</code> → adds routing setup.</li>
//                       <li><code class="singleLineCode">--style=scss|css|sass|less</code> → choose stylesheet format.</li>
//                       <li><code class="singleLineCode">--directory=.</code> → create app in current folder.</li>
//                       <li><code class="singleLineCode">--skip-install</code> → don’t run npm install.</li>
//                     </ul>
//                   </li>
//                 </ul>
//                 <div class="mt-2">
//                   <div class="snippet-card" data-aos="fade-up">
//                     <div class="snippet-header">
//                       <div>
//                         <strong>Fetch API (async/await)</strong>
//                         <div class="small text-muted">Modern network calls</div>
//                       </div>
//                       <div class="snippet-actions">
//                         <button class="btn btn-sm btn-outline-secondary me-1" onclick="copyCode('fetchExample')">Copy</button>
//                         <button class="btn btn-sm btn-outline-primary" onclick="openModal('codeModal', document.getElementById('fetchExample').textContent)">Preview</button>
//                       </div>
//                     </div>
//                     <pre class="language-js line-numbers"><code id="fetchExample">ng new my-app</code></pre>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//         </div>`;
