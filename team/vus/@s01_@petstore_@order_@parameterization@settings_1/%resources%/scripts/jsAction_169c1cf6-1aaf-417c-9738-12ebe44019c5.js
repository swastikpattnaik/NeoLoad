logger.info("Vuser ID: " + __getVirtualUserID());

function getCurrentIteration(context) {
    var iteration = context.variableManager.getValue("Iteration");
    
    if (iteration === null || iteration === undefined || iteration === "") {
        // fallback if not available
        iteration = "1";
    }
    
    return iteration;
}

// Usage
var iter = getCurrentIteration(context);
logger.info("Current Iteration: " + iter);

///////////////////////////////////////////////////////////////////////////////////////////////////

function getCurrentVUserID(context) {
    var vuserId = context.variableManager.getValue("VUserID");
    
    if (vuserId === null || vuserId === undefined || vuserId === "") {
        // fallback if not available
        vuserId = "0";
    }
    
    return vuserId;
}

// Usage
var vId = getCurrentVUserID(context);
logger.info("Current VUser ID: " + vId);

////////////////////////////////////////////////////////////////////////////////////////////////////