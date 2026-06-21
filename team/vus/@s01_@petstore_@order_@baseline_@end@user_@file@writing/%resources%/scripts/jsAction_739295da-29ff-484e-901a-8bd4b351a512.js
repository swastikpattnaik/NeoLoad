// Import Java classes for file handling
var file = new java.io.File("C:\\Users\\swast\\OneDrive\\Desktop\\output.txt"); // Specify the file path
var writer = new java.io.FileWriter(file, true); // Open the file in append mode
// Retrieve the value of a NeoLoad variable (e.g., extracted variable)
var extractedValue = context.variableManager.getValue("c_OrderID");
// Write the value to the file
writer.write(extractedValue + "\n");
// Close the writer to save changes
writer.close();