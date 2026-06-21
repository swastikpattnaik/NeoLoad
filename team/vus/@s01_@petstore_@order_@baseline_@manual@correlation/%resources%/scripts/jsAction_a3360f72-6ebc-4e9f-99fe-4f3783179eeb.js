//Executing windows commands programatically
var Runtime = java.lang.Runtime;
var process = Runtime.getRuntime().exec("cmd /c dir");

var BufferedReader = java.io.BufferedReader;
var InputStreamReader = java.io.InputStreamReader;

var reader = new BufferedReader(new InputStreamReader(process.getInputStream()));
var line;
while ((line = reader.readLine()) != null) {
    logger.info("CMD Output: " + line);
}


//Executing a batch file
Runtime.getRuntime().exec("cmd /c cd C:\\Users\\swast\\Documents\\ && NLWindowsProgram.bat")

//var Runtime = java.lang.Runtime;
//var process = Runtime.getRuntime().exec("cmd /c cd C:\\Users\\swast\\Documents\\ && NLWindowsProgram.bat");