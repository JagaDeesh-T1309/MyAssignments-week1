function launchBrowser(broswer) {

    if(broswer=="chrome")
        {
            console.log(broswer + " broswer is launched")
        }
        else if (broswer=="Firefox"){
            console.log(broswer +" broswer is launched")
        }
         else if (broswer == "Edge"){
            console.log(broswer +" broswer is launched")
        }
         else if (broswer == "Opera"){
            console.log(broswer + " broswer is launched")
        }
          else if (broswer == "Safari"){
            console.log(broswer +" broswer is launched")
        }
        else{ 
            console.log("broswer is undefined")
        }
}
function runTests(testtype) {

    switch (testtype) {
        case "sanity":
            console.log(testtype + " is running");
            break;
        case "regression":
            console.log(testtype + " is running");
            break;
        default:
            console.log(testtype + " is running");
            break;
    }
}
launchBrowser("Firefox")
runTests("smoke")