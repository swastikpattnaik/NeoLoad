var requestBody = null;

for(var i = 1; i <= parseInt(context.variableManager.getValue("p_PaxCount"), 10); i++)   {
    
        var firstName = context.variableManager.getValue("p_PaxFirstName");
        var lastName = context.variableManager.getValue("p_PaxLastName");    
    
        if ( i === 1)  {
                requestBody = "pass" + i + "=" + firstName + " " + lastName;
        } else {
                requestBody = requestBody + "&" + "pass" + i + "=" + firstName + " " + lastName;           
        }
      
}

context.variableManager.setValue("p_PaxBody", requestBody.replace(/ /g, "+"));

var paramOutboundFlight = context.variableManager.getValue("c_OutboundFlight");
var paramReturnFlight = context.variableManager.getValue("c_returnFlight");
        
var URLEncoder = Packages.java.net.URLEncoder;

context.variableManager.setValue("c_OutboundFlight", URLEncoder.encode(paramOutboundFlight, "UTF-8"));
context.variableManager.setValue("c_returnFlight", URLEncoder.encode(paramReturnFlight, "UTF-8"));