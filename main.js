
                    function calculate(){
                        var rad = document.getElementById("rad").value;
                        var area = (Number(rad) * Number(rad)) * Math.PI
                        document.getElementById("SurfaceArea").innerHTML = "The Surface Area of the Circle is " + area;
                     }
