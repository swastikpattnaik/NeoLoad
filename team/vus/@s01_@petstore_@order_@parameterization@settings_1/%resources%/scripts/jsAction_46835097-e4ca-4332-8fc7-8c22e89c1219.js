//logger.info("User ID: " + context.currentVU.id + ", Iteration Number:  " + context.currentVU.getCurrentIteration());

// Import Java classes for file handling
var file = new java.io.File("C:\\Users\\swast\\OneDrive\\Desktop\\output3.txt"); // Specify the file path
var writer = new java.io.FileWriter(file, true); // Open the file in append mode
// Retrieve the value of a NeoLoad variable (e.g., extracted variable)
// var extractedValue = context.variableManager.getValue("c_OrderID");
// Write the value to the file
writer.write("User Path Name: " + __getUserPathName() + ", User ID: " + context.currentVU.id + ", Iteration Number: " + context.currentVU.getCurrentIteration() + ", City Name: " + context.variableManager.getValue("p_Address.City") + "\n");
// Close the writer to save changes
writer.close();