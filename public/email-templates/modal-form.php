<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'phpmailer/Exception.php';
require 'phpmailer/PHPMailer.php';
require 'phpmailer/SMTP.php';

header('Content-Type: application/json');

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Sanitize and Validate
    $name    = htmlspecialchars(strip_tags($_POST['name']));
    $email   = filter_var($_POST['email'], FILTER_SANITIZE_EMAIL);
    $phone   = htmlspecialchars(strip_tags($_POST['phone']));
    $course  = htmlspecialchars(strip_tags($_POST['course']));
    $message = htmlspecialchars(strip_tags($_POST['message']));

   if (
    empty($name) ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    empty($phone) ||
    empty($course) ||
    empty($message)
) {
    echo json_encode([
        'status' => 'error',
        'message' => 'Please fill all required fields.'
    ]);
    exit;
}
// If message is empty, set a default string
$message = !empty($message) ? $message : "No message provided.";

    $mail = new PHPMailer(true);
    try {
        $mail->isSMTP();
        $mail->Host       = 'smtp.zoho.in';
        $mail->SMTPAuth   = true;
        $mail->Username   = 'info@zilauntraininginstitute.in';
        $mail->Password   = 'VSnTWfs120h1'; // Use App Password
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = 587;

        $mail->setFrom('info@zilauntraininginstitute.in', 'Zilaun Institute');
        $mail->addAddress('info@zilauntraininginstitute.in');
        $mail->addReplyTo($email, $name);

        $mail->isHTML(true);
        $mail->Subject = 'New Quote Request: ' . $course;
        $mail->Body    = "<h3>Quote Request</h3><p><b>Name:</b> $name<br><b>Email:</b> $email<br><b>Phone:</b> $phone<br><b>Course:</b> $course<br><b>Msg:</b> $message</p>";

        $mail->send();
        echo json_encode(['status' => 'success']);
    } catch (Exception $e) {
        echo json_encode(['status' => 'error', 'message' => $mail->ErrorInfo]);
    }
    exit;
}
?>