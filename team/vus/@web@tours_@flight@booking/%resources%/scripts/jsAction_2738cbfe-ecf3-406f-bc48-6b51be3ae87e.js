var depCity = context.variableManager.getValue("c_DepartureCity_rand");
var arrCity = context.variableManager.getValue("c_ArrivalCity_rand");

var depCityCnt = parseInt(context.variableManager.getValue("c_DepartureCity_matchNr"), 10);

for( var i = 1; i <= depCityCnt; i++)
{

    if (depCity === arrCity) {       
        depCity = context.variableManager.getValue("c_DepartureCity_" + i);
    }
     else {
               context.variableManager.setValue("p_DepartureCity", depCity);
               context.variableManager.setValue("p_ArrivalCity", arrCity);
               break;
    }
}