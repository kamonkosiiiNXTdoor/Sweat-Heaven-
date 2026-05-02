$(window).on("load", function () {

    function startInfiniteScroll($track, duration, direction = "left") {
        const $parent = $track.parent();
        const trackWidth = $track.get(0).scrollWidth;
        const windowWidth = $(window).width();

        // 1. Fill the track until it is at least 2x the window width
        // This prevents a "blank gap" on large monitors
        while ($track.get(0).scrollWidth < (windowWidth * 2)) {
            $track.append($track.html());
        }

        // 2. Clone one final time to create the "overflow" for the seamless loop
        $track.append($track.html());

        // 3. Determine animation
        const animationName = (direction === "left") ? "scrollLeft" : "scrollRight";

        $track.css({
            "animation-name": animationName,
            "animation-duration": duration + "ms",
            "animation-timing-function": "linear",
            "animation-iteration-count": "infinite"
        });
    }

    // Initialize with speeds
    startInfiniteScroll($(".top-row .track"), 250000, "left");
    startInfiniteScroll($(".bottom-row .track"), 300000, "right");
});

function navigateMenu() {
    const selector = document.getElementById('treatSelector');
    const destination = selector.value;

    // Only redirect if a valid page value is selected
    if (destination !== "") {
        window.location.href = destination;
    }
}

function previewFiles() {
    const previewContainer = document.getElementById('file-preview-container');
    const files = document.getElementById('cake-upload').files;
    
    // Clear previous previews
    previewContainer.innerHTML = '';

    if (files) {
        [].forEach.call(files, readAndPreview);
    }

    function readAndPreview(file) {
        // Make sure it's an image
        if (!/\.(jpe?g|png|gif)$/i.test(file.name)) {
            return;
        }
        
        const reader = new FileReader();
        reader.addEventListener("load", function() {
            const image = new Image();
            image.title = file.name;
            image.src = this.result;
            image.className = "preview-thumb";
            previewContainer.appendChild(image);
        }, false);

        reader.readAsDataURL(file);
    }
}

function handleWish(event) {
    // 1. Prevent the page from reloading
    event.preventDefault();

    // 2. The Magical Alert
    alert("✨ Your wish has been sent to the bakery! ✨\n\nOur head baker is already warming up the oven. Check your email soon!");

    // 3. Clear the form so it's ready for another wish
    const form = document.getElementById('custom-cake-form');
    form.reset();

    // 4. Clear the image previews (if you used the code from before)
    const previewContainer = document.getElementById('file-preview-container');
    if (previewContainer) {
        previewContainer.innerHTML = '';
    }

    // 5. Scroll the user back to the top (Optional)
    window.scrollTo({ top: 0, behavior: 'smooth' });
}