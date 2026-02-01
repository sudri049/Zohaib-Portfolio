// /*  Typing animation   */
// var typed = new Typed(".typing", {
//     strings: ["Backend Developer", "Digital Marketer"],
//     typeSpeed: 100,
//     backSpeed: 60,
//     loop: true,
//     backDelay: 1000,
//     preStringTyped: function(arrayPos, self) {
//         // Remove active class from all paragraphs
//         document.querySelectorAll('.dynamic-para').forEach(para => {
//             para.classList.remove('active');
//         });
//     },
//     onStringTyped: function(arrayPos, self) {
//         // Add active class to corresponding paragraph
//         if (self.strings[arrayPos] === "Backend Developer") {
//             document.getElementById('para1').classList.add('active');
//         } else if (self.strings[arrayPos] === "Digital Marketer") {
//             document.getElementById('para2').classList.add('active');
//         }
//     }
// });
// // Aside
// const nav=document.querySelector(".nav"),
//     navList= nav.querySelectorAll("li"),
//     totalNavList= navList.length,
//     allSection= document.querySelectorAll(".section"),
//     totalSection= allSection.length;
//     for(let i = 0; i<totalNavList; i++){
//         const a = navList[i].querySelector("a");
//         a.addEventListener("click", function(){
//             removeBackground();
//             for(let j= 0; j<totalNavList; j++){
//                 if(navList[j].querySelector("a").classList.contains("active")){
//                     addBackSection(j);
//                     // allSection[j].classList.add("back-section");
//                 }
//                 navList[j].querySelector("a").classList.remove("active")
//             }
//             this.classList.add("active")
//             showSection(this);
//             if(window.innerHeight<1200){
//                 asideSectionTogglerBtn();
//             }
//         })
//     }
//     function removeBackground(){
//         for(let i=0; i<totalSection; i++){
//             allSection[i].classList.remove("back-section");
//         }
//     }
//     function addBackSection(num){
//         allSection[num].classList.add("back-section");
//     }
//     function showSection(element){
//         for(let i=0; i<totalSection; i++){
//             allSection[i].classList.remove("active");
//         }
//         const target=element.getAttribute("href").split("#")[1]
//         document.querySelector("#" + target).classList.add("active") 
//     }
//     function updateNav(element){
//         for(let i= 0; i<totalNavList; i++){
//             navList[i].querySelector("a").classList.remove("active");
//             const target=element.getAttribute("href").split("#")[1]
//             if(target=== navList[i].querySelector("a").getAttribute("href").split("#")[1]){
//                 navList[i].querySelector("a").classList.add("active");
//             }
//         }
//     }
//     document.querySelector(".hire-me").addEventListener("click", function(){
//         const sectionindex= this.getAttribute("data-section-index");
//         // console.log(sectionindex)
//         showSection(this)
//         updateNav(this);
//         removeBackSection();
//         addBackSection(sectionindex);
//     })
//     const navTogglerBtn= document.querySelector(".nav-toggler"),
//         aside= document.querySelector(".aside");
//         navTogglerBtn.addEventListener("click", ()=>{
//             asideSectionTogglerBtn();
//         })        
//         function asideSectionTogglerBtn(){
//             aside.classList.toggle("open");
//             navTogglerBtn.classList.toggle("open");
//             for(let i= 0; i<totalSection; i++){
//                 allSection[i].classList.toggle("open");
//             }
//         }




/*  Typing animation with 5-second pause */
/*  Typing animation with 5-second pause */
/*  Typing animation with explicit delays */
/*  Custom Typing Animation with Paragraph Switching */
document.addEventListener('DOMContentLoaded', function() {
    const typingElement = document.querySelector('.typing');
    const para1 = document.getElementById('para1');
    const para2 = document.getElementById('para2');
    
    // Strings to type
    const strings = ["Backend Developer", "Digital Marketer"];
    let currentStringIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    let isTyping = true;
    
    // Typing speed
    const typeSpeed = 100;
    const deleteSpeed = 60;
    const pauseTime = 5000; // 5 seconds
    
    // Initially show para1 and hide para2
    para1.style.display = 'block';
    para1.style.opacity = '1';
    para2.style.display = 'none';
    
    // Function to type a character
    function typeCharacter() {
        const currentString = strings[currentStringIndex];
        
        if (!isDeleting && isTyping) {
            // Typing mode - add one character
            if (currentCharIndex <= currentString.length) {
                typingElement.textContent = currentString.substring(0, currentCharIndex);
                currentCharIndex++;
                
                // Update paragraph based on which string we're typing
                if (currentString === "Backend Developer") {
                    para1.style.display = 'block';
                    para2.style.display = 'none';
                    para1.style.opacity = '1';
                } else {
                    para1.style.display = 'none';
                    para2.style.display = 'block';
                    para2.style.opacity = '1';
                }
                
                setTimeout(typeCharacter, typeSpeed);
            } else {
                // Finished typing, pause for 5 seconds
                isTyping = false;
                setTimeout(() => {
                    isDeleting = true;
                    typeCharacter();
                }, pauseTime);
            }
        } else if (isDeleting) {
            // Deleting mode - remove one character
            if (currentCharIndex > 0) {
                typingElement.textContent = currentString.substring(0, currentCharIndex - 1);
                currentCharIndex--;
                setTimeout(typeCharacter, deleteSpeed);
            } else {
                // Finished deleting, move to next string
                isDeleting = false;
                currentStringIndex = (currentStringIndex + 1) % strings.length;
                isTyping = true;
                
                // Start typing next string after a short delay
                setTimeout(typeCharacter, 500);
            }
        }
    }
    
    // Start the typing animation
    setTimeout(typeCharacter, 1000);
});

// Rest of your navigation code remains exactly the same...
const nav = document.querySelector(".nav"),
    navList = nav.querySelectorAll("li"),
    totalNavList = navList.length,
    allSection = document.querySelectorAll(".section"),
    totalSection = allSection.length;
    
for(let i = 0; i < totalNavList; i++){
    const a = navList[i].querySelector("a");
    a.addEventListener("click", function(){
        removeBackground();
        for(let j = 0; j < totalNavList; j++){
            if(navList[j].querySelector("a").classList.contains("active")){
                addBackSection(j);
            }
            navList[j].querySelector("a").classList.remove("active")
        }
        this.classList.add("active")
        showSection(this);
        if(window.innerHeight < 1200){
            asideSectionTogglerBtn();
        }
    })
}

function removeBackground(){
    for(let i = 0; i < totalSection; i++){
        allSection[i].classList.remove("back-section");
    }
}

function addBackSection(num){
    allSection[num].classList.add("back-section");
}

function showSection(element){
    for(let i = 0; i < totalSection; i++){
        allSection[i].classList.remove("active");
    }
    const target = element.getAttribute("href").split("#")[1]
    document.querySelector("#" + target).classList.add("active") 
}

function updateNav(element){
    for(let i = 0; i < totalNavList; i++){
        navList[i].querySelector("a").classList.remove("active");
        const target = element.getAttribute("href").split("#")[1]
        if(target === navList[i].querySelector("a").getAttribute("href").split("#")[1]){
            navList[i].querySelector("a").classList.add("active");
        }
    }
}

document.querySelector(".hire-me").addEventListener("click", function(){
    const sectionindex = this.getAttribute("data-section-index");
    showSection(this)
    updateNav(this);
    removeBackSection();
    addBackSection(sectionindex);
})

const navTogglerBtn = document.querySelector(".nav-toggler"),
    aside = document.querySelector(".aside");
    
navTogglerBtn.addEventListener("click", () => {
    asideSectionTogglerBtn();
})

function asideSectionTogglerBtn(){
    aside.classList.toggle("open");
    navTogglerBtn.classList.toggle("open");
    for(let i = 0; i < totalSection; i++){
        allSection[i].classList.toggle("open");
    }
}




// =============================================
// ENHANCED CV DOWNLOAD WITH ERROR HANDLING
// =============================================

// =============================================
// CV DOWNLOAD FROM URL FUNCTIONALITY
// =============================================

function downloadCV(event) {
    event.preventDefault();
    
    // Your CV URL from Cloudinary
    const cvUrl = 'https://res.cloudinary.com/dcp2tinpj/image/upload/v1767509483/ffdsqxyryagqfymlyxe6.png';
    const cvFileName = 'Zohaib_Jaffar_CV.png'; // Changed to .png since it's an image
    
    // Create download link
    const link = document.createElement('a');
    link.href = cvUrl;
    link.download = cvFileName;
    
    // Add to body, trigger download, and remove
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Show success message
    showMessage('CV download started!', 'success');
    
    // Optional: Track download with timeout
    setTimeout(() => {
        // You can add analytics or tracking here
        console.log('CV download attempted from URL:', cvUrl);
    }, 100);
}

function showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'download-message';
    messageDiv.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        ${message}
    `;
    
    // Style the message
    Object.assign(messageDiv.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '5px',
        backgroundColor: type === 'success' ? '#4CAF50' : '#f44336',
        color: 'white',
        fontFamily: "'Poppins', sans-serif",
        fontSize: '14px',
        zIndex: '10000',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        animation: 'slideIn 0.3s ease'
    });
    
    document.body.appendChild(messageDiv);
    
    // Remove after 5 seconds
    setTimeout(() => {
        messageDiv.style.animation = 'fadeOut 0.5s ease';
        setTimeout(() => {
            document.body.removeChild(messageDiv);
        }, 500);
    }, 5000);
}

// Add styles for animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(style);

// Attach event listener
document.addEventListener('DOMContentLoaded', function() {
    const downloadBtn = document.getElementById('download-cv');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', downloadCV);
    }
});