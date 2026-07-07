<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Manually include the PHPMailer files based on your specific folder structure
require 'phpmailer/Exception.php';
require 'phpmailer/PHPMailer.php';
require 'phpmailer/SMTP.php';

header('Content-Type: application/json');

// ... rest of your code

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    // 1. Sanitize Inputs
    $name    = htmlspecialchars(strip_tags($_POST['name']));
    $email   = filter_var($_POST['email'], FILTER_SANITIZE_EMAIL);
    $phone   = htmlspecialchars(strip_tags($_POST['phone']));
    $course  = htmlspecialchars(strip_tags($_POST['course']));
    $comment = htmlspecialchars(strip_tags($_POST['comment']));

   // 2. Server-side Validation
if (empty($name) || empty($email) || empty($phone) || empty($course)) {
    echo json_encode(['status' => 'error', 'message' => 'Please fill in all required fields.']);
    exit;
}

// 3. Google reCAPTCHA Verification
$secretKey = "6LdKCwwtAAAAAEtMl7vkRwNihelKEImSZcnPhoGa";
$captchaResponse = $_POST['g-recaptcha-response'] ?? '';

if (empty($captchaResponse)) {
    echo json_encode([
        'status' => 'error',
        'message' => 'Please verify that you are not a robot.'
    ]);
    exit;
}

$verifyURL = "https://www.google.com/recaptcha/api/siteverify";

$response = file_get_contents(
    $verifyURL .
    "?secret=" . urlencode($secretKey) .
    "&response=" . urlencode($captchaResponse)
);

$responseData = json_decode($response);

if (!$responseData->success) {
    echo json_encode([
        'status' => 'error',
        'message' => 'Captcha verification failed.'
    ]);
    exit;
}

$mail = new PHPMailer(true);

    try {
        // 3. Zoho SMTP Settings
        $mail->isSMTP();
        $mail->Host       = 'smtp.zoho.in'; // Use smtp.zoho.com if not in India
        $mail->SMTPAuth   = true;
        $mail->Username   = 'info@zilauntraininginstitute.in'; // YOUR ZOHO EMAIL
        $mail->Password   = 'VSnTWfs120h1'; // GENERATED APP PASSWORD
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = 587;

        // 4. Email Recipients
        $mail->setFrom('info@zilauntraininginstitute.in', 'Website Enquiry');
        $mail->addAddress('info@zilauntraininginstitute.in'); // Where you receive the lead
        $mail->addReplyTo($email, $name);

        // 5. Email Content
        $mail->isHTML(true);
        $mail->Subject = 'New Course Enquiry: ' . $course;
        $mail->Body    = "
            <div style='font-family: Arial, sans-serif;'>
                <h2>New Course Inquiry Received</h2>
                <p><b>Name:</b> $name</p>
                <p><b>Email:</b> $email</p>
                <p><b>Phone:</b> $phone</p>
                <p><b>Selected Course:</b> $course</p>
                <p><b>Message:</b><br>" . nl2br($comment) . "</p>
            </div>
        ";

        $mail->send();
        
        // Return success for the modal
        echo json_encode(['status' => 'success']);

    } catch (Exception $e) {
        echo json_encode(['status' => 'error', 'message' => $mail->ErrorInfo]);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'Invalid request method.']);
}
?>