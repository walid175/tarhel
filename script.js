
const counters = document.querySelectorAll('.count');
const speed = 200; // سرعة العد

const options = {
    threshold: 0.5
};

const startCounting = (entry) => {
    if(entry[0].isIntersecting){
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const increment = target / speed;

                if(count < target){
                    counter.innerText = Math.ceil(count + increment);
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
        observer.disconnect(); // توقف عن المراقبة بعد العد
    }
};

const observer = new IntersectionObserver(startCounting, options);
observer.observe(document.querySelector('.about-stats'));

