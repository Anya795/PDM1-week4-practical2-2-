    function setup () {
        createCanvas (600, 600);

    }

    function draw() {
        background (255);
        stroke (255, 0, 255);
        let x = 0
        while (x <= 600) {
            line(0, x, 600, 600);
            x += 8;
        
        }
        stroke (3); 
        let r = 0
         while (r < 600) {
            line(0, r, 600, 0);
            r += 8;
         }

         stroke (0, 0, 255); 
        let b = 0
         while (b < 600) {
            line(600, b, 300, 300);
            b += 8;
         }


    }