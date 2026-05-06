const skills = document.querySelectorAll(".skill-progress");

const obs = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
        if(e.isIntersecting){
            e.target.style.width = e.target.dataset.width;
        }
    });
});

skills.forEach(s=>obs.observe(s));