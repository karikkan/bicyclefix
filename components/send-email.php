<?php
// Set response type to JSON and handle Cross-Origin Resource Sharing (CORS)
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *'); // Allows requests from any origin
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight requests sent by browsers to check CORS permissions
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Ensure the request method is POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405); // Method Not Allowed
    echo json_encode(['error' => 'This endpoint only accepts POST requests.']);
    exit();
}

// --- Get JSON input from the React app ---
$input = file_get_contents('php://input');
$data = json_decode($input, true);

// Exit if JSON is invalid or empty
if (json_last_error() !== JSON_ERROR_NONE || !$data) {
    http_response_code(400); // Bad Request
    echo json_encode(['error' => 'Invalid JSON data provided.']);
    exit();
}

// --- Validate required fields ---
// These fields must be present in the JSON payload
$required_fields = ['name', 'phone', 'email', 'to_email'];
foreach ($required_fields as $field) {
    if (empty($data[$field])) {
        http_response_code(400); // Bad Request
        echo json_encode(['error' => "Missing required field: $field"]);
        exit();
    }
}


// --- Sanitize and assign variables from the form data ---
$name = htmlspecialchars(trim($data['name']));
$phone = htmlspecialchars(trim($data['phone']));
$email = filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL);
$brand = !empty($data['brand']) ? htmlspecialchars(trim($data['brand'])) : 'Not specified';
$bikeType = !empty($data['bikeType']) ? htmlspecialchars(trim($data['bikeType'])) : 'Not specified';
$service = !empty($data['service']) ? htmlspecialchars(trim($data['service'])) : 'Not specified';
$location = !empty($data['location']) ? htmlspecialchars(trim($data['location'])) : 'Not specified';
$address = !empty($data['address']) ? htmlspecialchars(trim($data['address'])) : 'Not specified';
$message_text = !empty($data['message']) ? htmlspecialchars(trim($data['message'])) : 'No additional details provided.';
$to_email = filter_var(trim($data['to_email']), FILTER_SANITIZE_EMAIL);


// --- Further validate email formats ---
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid customer email format provided.']);
    exit();
}
if (!filter_var($to_email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid recipient email format configured in the form.']);
    exit();
}

// --- Email Configuration ---
$subject = "New Bicycle Repair Booking from " . $name;
// Using a no-reply email from your domain is best practice
$from_email = "noreply@" . ($_SERVER['HTTP_HOST'] ?? 'bicyclefix.ae');
$from_name = "Bike Repair Booking Form";

// --- Create HTML Email Content ---
$email_body = "
<html>
<head>
    <title>New Bicycle Repair Booking Request</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 20px auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        .header { background-color: #f8f9fa; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; border-bottom: 1px solid #ddd; }
        h2 { color: #333; }
        .field { margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid #eee; }
        .label { font-weight: bold; color: #555; display: block; margin-bottom: 5px; }
        .value { color: #222; }
        .message-box { background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin-top: 15px; border: 1px solid #eee; }
        .footer { text-align: center; margin-top: 20px; font-size: 0.8em; color: #999; }
    </style>
</head>
<body>
    <div class='container'>
        <div class='header'>
            <h2>🚲 New Bicycle Repair Booking</h2>
        </div>
        
        <h3>Customer Details</h3>
        <div class='field'>
            <span class='label'>Name:</span>
            <span class='value'>$name</span>
        </div>
        <div class='field'>
            <span class='label'>Phone:</span>
            <span class='value'>$phone</span>
        </div>
        <div class='field'>
            <span class='label'>Email:</span>
            <span class='value'>$email</span>
        </div>
        <div class='field'>
            <span class='label'>Location:</span>
            <span class='value'>$location</span>
        </div>
        <div class='field'>
            <span class='label'>Address:</span>
            <span class='value'>$address</span>
        </div>
        
        <h3>Booking Details</h3>
        <div class='field'>
            <span class='label'>Bicycle Brand:</span>
            <span class='value'>$brand</span>
        </div>
        <div class='field'>
            <span class='label'>Bicycle Type:</span>
            <span class='value'>$bikeType</span>
        </div>
        <div class='field'>
            <span class='label'>Service Required:</span>
            <span class='value'>$service</span>
        </div>
        
        <div class='message-box'>
            <span class='label'>Additional Details:</span>
            <p class='value'>" . nl2br($message_text) . "</p>
        </div>
        
        <div class='footer'>
            This email was sent from the booking form on " . date('Y-m-d H:i:s') . "
        </div>
    </div>
</body>
</html>
";

// --- Set Email Headers for HTML email ---

$headers = [
    'MIME-Version: 1.0',
    'Content-type: text/html; charset=UTF-8',
    "From: $from_name <$from_email>",
    "Reply-To: $name <$email>", // Allows you to directly reply to the customer
    'Bcc: ridewellall@gmail.com, bicyclefixdubai@gmail.com',
    'X-Mailer: PHP/' . phpversion()
];

// --- Send the Email ---
if (mail($to_email, $subject, $email_body, implode("\r\n", $headers))) {
    http_response_code(200); // OK
    echo json_encode([
        'success' => true,
        'message' => 'Booking request sent successfully!'
    ]);
} else {
    // This indicates a server configuration issue with the mail() function
    http_response_code(500); // Internal Server Error
    echo json_encode([
        'error' => 'Server failed to send email. Please check server mail configuration and logs.'
    ]);
}
?>

