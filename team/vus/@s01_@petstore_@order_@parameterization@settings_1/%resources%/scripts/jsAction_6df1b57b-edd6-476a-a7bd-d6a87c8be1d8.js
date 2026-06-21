////////////////////////////////////////////////////////////////////////////////////////////////////////////
//HTML_TO_TEXT_Conversion
// Initialize once
var StringEscapeUtils = Packages.org.apache.commons.lang3.StringEscapeUtils;

// Set variable
var value = "Hello &amp; Welcome to &lt;b&gt;NeoLoad&lt;/b&gt;";
context.variableManager.setValue("encoded_value", value);

// Function
function htmlDecodeToPlainText(encodedText) {
    if (!encodedText) return "";
    return StringEscapeUtils.unescapeHtml4(encodedText);
}

// Usage
var encoded = context.variableManager.getValue("encoded_value");
var plain = htmlDecodeToPlainText(encoded);

// Store decoded value (useful later)
context.variableManager.setValue("decoded_value", plain);

// Log
logger.info("Decoded Plain Text: " + plain);

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//HTML_TO_URL_Conversion
var StringEscapeUtils = Packages.org.apache.commons.lang3.StringEscapeUtils;
var URLEncoder = Packages.java.net.URLEncoder;

function htmlToUrlEncode(text) {
    if (!text) return "";

    var decoded = StringEscapeUtils.unescapeHtml4(text);
    var encoded = URLEncoder.encode(decoded, "UTF-8");

    // Convert to JS string before replace
    return String(encoded).replace(/\+/g, "%20");
}

// Usage
var value = "Hello &amp; Welcome to &lt;b&gt;LoadRunner&lt;/b&gt;";
context.variableManager.setValue("encoded_value", value);

var input = context.variableManager.getValue("encoded_value");
var finalValue = htmlToUrlEncode(input);

context.variableManager.setValue("url_encoded_value", finalValue);

logger.info("Final URL Encoded Text: " + finalValue);

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//TEXT_TO_URL_Conversion
var text1 = "Welcome to World & Happy B'Day boy!";
var encoded = URLEncoder.encode(text1, "UTF-8")

logger.info("URL Encoded Text is : " + String(encoded).replace(/\+/g, "%20"));

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//TEXT_TO_HTML_Conversion
var StringEscapeUtils = Packages.org.apache.commons.lang3.StringEscapeUtils;

var text5 = "Welcome to World & Happy B'Day <b>boy</b>!";
var encoded = StringEscapeUtils.escapeHtml4(text5);

// Fix single quote issue
encoded = encoded.split("'").join("&#39;");

logger.info("HTML Encoded: " + encoded);

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//URL_TO_TEXT_Conversion
var URLDecoder = Packages.java.net.URLDecoder;
var StandardCharsets = Packages.java.nio.charset.StandardCharsets;

var encoded3 = "Welcome%20to%20World%20%26%20Happy%20B%27Day%20boy%21";

// Decode
var decoded3 = URLDecoder.decode(encoded3, StandardCharsets.UTF_8.toString());

logger.info("Decoded Plain Text: " + decoded3);

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//URL_TO_HTML_Conversion

var URLDecoder = Packages.java.net.URLDecoder;
var StandardCharsets = Packages.java.nio.charset.StandardCharsets;

// Use commons-text if available, else fallback to lang3
var StringEscapeUtils;
try {
    StringEscapeUtils = Packages.org.apache.commons.text.StringEscapeUtils;
} catch (e) {
    StringEscapeUtils = Packages.org.apache.commons.lang3.StringEscapeUtils;
}

var urlEncoded6 = "Welcome%20to%20World%20%26%20Happy%20B%27Day%20%3Cb%3Eboy%3C%2Fb%3E%21";

// Step 1: URL Decode
var decoded6 = URLDecoder.decode(urlEncoded6, StandardCharsets.UTF_8.toString());

// Step 2: HTML Encode
var htmlEncoded6 = StringEscapeUtils.escapeHtml4(decoded6);

// Fix for single quote if needed
htmlEncoded6 = htmlEncoded6.split("'").join("&#39;");

logger.info("Final HTML Encoded Text: " + htmlEncoded6);