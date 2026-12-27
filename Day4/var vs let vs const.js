const browserVersion = "Chrome";

function getBrowserVersion() {
    
    if (browserVersion === "Chrome") {
    
        let browserVersion = "Edge";
        var browserVersion1 = "Firefox";
            console.log("Browser Version (var):", browserVersion1, "Inside Block");
            console.log("Browser Version (let):", browserVersion, "Inside Block");

    }

            console.log("Browser Version (let):", browserVersion, "Outside Block");
            console.log("Browser Version (var):", browserVersion1, "Outside Block");
}
getBrowserVersion();