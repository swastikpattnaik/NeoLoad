// Set NeoLoad variable(NL Parameter to Integer)
//===========================================================//
// a-> NL Parameter to String
//=================//
var matchCountStr = context.variableManager.getValue("c_Category_matchNr");
// b-> String to Integer
//=================//
var categoryCount = parseInt(matchCountStr, 10);   
    
//for( var i = 1; ; i++)
for( var i = 1; i <= categoryCount; i++)
{
    var value = context.variableManager.getValue("c_Category_" + i);
    if (value == null) {
        break;  // stop when no more values exist
    }
    logger.info("Value " + i + ": " + value);
}

// Set NeoLoad variable(String to NL Parameter)
//===========================================================//
var myString = "Kashmir";
context.variableManager.setValue("Place", myString);
logger.info("Place Name" + ": " + context.variableManager.getValue("Place"));

// Set NeoLoad variable(Integer to NL Parameter)
//===========================================================//
var myInt = 42;
context.variableManager.setValue("Age", myInt.toString());
var val1 = context.variableManager.getValue("Age");
logger.info("Type: " + typeof val1);

// Set NeoLoad variable(Integer to String)
//===========================================================//
var myInt1 = 142;
var myStr1 = myInt1.toString();
logger.info("Type 1: " + typeof myStr1);