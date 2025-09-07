<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

// Get JSON input
$input = file_get_contents('php://input');
$data = json_decode($input, true);

// Validate required fields
$required_fields = ['name', 'phone', 'issue', 'to_email'];
foreach ($required_fields as $field) {
    if (empty($data[$field])) {
        http_response_code(400);
        echo json_encode(['error' => "Missing required field: $field"]);
        exit();
    }
}

// Sanitize inputs
$name = htmlspecialchars(trim($data['name']));
$phone = htmlspecialchars(trim($data['phone']));
$email = !empty($data['email']) ? filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL) : 'Not provided';
$scooterBrand = !empty($data['scooterBrand']) ? htmlspecialchars(trim($data['scooterBrand'])) : 'Not specified';
$issue = htmlspecialchars(trim($data['issue']));
$location = !empty($data['location']) ? htmlspecialchars(trim($data['location'])) : 'Not specified';
$serviceType = !empty($data['serviceType']) ? htmlspecialchars(trim($data['serviceType'])) : 'Not specified';
$to_email = filter_var(trim($data['to_email']), FILTER_SANITIZE_EMAIL);

// Validate email format if provided
if (!empty($data['email']) && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid email format']);
    exit();
}

// Validate to_email
if (!filter_var($to_email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid recipient email']);
    exit();
}

// Email configuration
$subject = "New E-Scooter Repair Booking Request - $name";
$from_email = "noreply@" . $_SERVER['HTTP_HOST']; // Use your domain
$from_name = "EscooterFix.ae Booking System";

// Create email content
$message = "
<html>
<head>
    <title>New Booking Request</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin-bottom: 20px; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #555; }
        .value { margin-left: 10px; }
        .highlight { background-color: #fff3cd; padding: 10px; border-radius: 3px; margin: 10px 0; }
    </style>
</head>
<body>
    <div class='container'>
        <div class='header'>
            <h2>🛴 New E-Scooter Repair Booking Request</h2>
            <p>A new customer has submitted a repair booking request through your website.</p>
        </div>
        
        <div class='field'>
            <span class='label'>Customer Name:</span>
            <span class='value'>$name</span>
        </div>
        
        <div class='field'>
            <span class='label'>Phone Number:</span>
            <span class='value'>$phone</span>
        </div>
        
        <div class='field'>
            <span class='label'>Email:</span>
            <span class='value'>$email</span>
        </div>
        
        <div class='field'>
            <span class='label'>E-Scooter Brand:</span>
            <span class='value'>$scooterBrand</span>
        </div>
        
        <div class='field'>
            <span class='label'>Service Type:</span>
            <span class='value'>$serviceType</span>
        </div>
        
        <div class='field'>
            <span class='label'>Location:</span>
            <span class='value'>$location</span>
        </div>
        
        <div class='highlight'>
            <div class='field'>
                <span class='label'>Issue Description:</span>
                <br><span class='value'>$issue</span>
            </div>
        </div>
        
        <hr>
        <p><strong>⏰ Next Steps:</strong> Contact the customer within 15 minutes as promised!</p>
        <p><small>This email was sent from EscooterFix.ae booking form on " . date('Y-m-d H:i:s') . "</small></p>
    </div>
</body>
</html>
";

// Email headers
$headers = [
    'MIME-Version: 1.0',
    'Content-type: text/html; charset=UTF-8',
    "From: $from_name <$from_email>",
    "Reply-To: $email",
    "Bcc: ridewellall@gmail.com", // Added this line for BCC
    'X-Mailer: PHP/' . phpversion()
];

// Send email
$mail_sent = mail($to_email, $subject, $message, implode("\r\n", $headers));

if ($mail_sent) {
    // Log successful booking (optional)
    error_log("Booking request sent successfully to $to_email from $name ($phone)");
    
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Booking request sent successfully'
    ]);
} else {
    // Log error
    error_log("Failed to send booking email to $to_email from $name ($phone)");
    
    http_response_code(500);
    echo json_encode([
        'error' => 'Failed to send email. Please try again or contact us directly.'
    ]);
}
?>