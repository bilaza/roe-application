<?php
/**
 * API Endpoint: Submit Student Registration
 * URL: http://localhost/royal_api/submit_registration.php
 */

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'vendor/autoload.php';

$json = file_get_contents("php://input");
$data = json_decode($json, true);

if (!$data) {
    echo json_encode(["success" => false, "message" => "No data received"]);
    exit;
}

$mail = new PHPMailer(true);

try {
    // --- SMTP SETTINGS ---
    $mail->isSMTP();
    $mail->Host       = 'mail.roe.co.tz'; // Or your hosting mail server
    $mail->SMTPAuth   = true;
    $mail->Username   = 'system@roe.co.tz'; 
    $mail->Password   = 'ZTHTFZNz37LjfPq83hEv'; 
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;

    // --- EMAIL SETTINGS ---
    $mail->setFrom('your-email@gmail.com', 'Royal Overseas Form');
    $mail->addAddress('info@royaloverseas.com'); // CHANGE THIS to the admin email
    $mail->addReplyTo($data['email'], $data['fullName']);

    // --- CONTENT ---
    $mail->isHTML(true);
    $mail->Subject = "New Registration: " . $data['fullName'];

    $emailBody = "
    <div style='font-family: Arial, sans-serif; color: #333; max-width: 600px; border: 1px solid #ddd; padding: 20px;'>
        <h2 style='color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 10px;'>New Registration Received</h2>
        
        <table width='100%' cellpadding='5'>
            <tr><td colspan='2' style='background:#f3f4f6;'><strong>Personal Info</strong></td></tr>
            <tr><td><strong>Name:</strong></td><td>{$data['fullName']}</td></tr>
            <tr><td><strong>Email:</strong></td><td>{$data['email']}</td></tr>
            <tr><td><strong>Region:</strong></td><td>{$data['region']}</td></tr>

            <tr><td colspan='2' style='background:#f3f4f6;'><strong>Contact Numbers</strong></td></tr>
            <tr><td><strong>Phone:</strong></td><td>{$data['phone']}</td></tr>
            <tr><td><strong>WhatsApp:</strong></td><td>{$data['whatsapp']}</td></tr>
            <tr><td><strong>Parent:</strong></td><td>{$data['parentPhone']}</td></tr>

            <tr><td colspan='2' style='background:#f3f4f6;'><strong>Education</strong></td></tr>
            <tr><td><strong>Status:</strong></td><td>{$data['status']}</td></tr>
            <tr><td><strong>Level:</strong></td><td>{$data['level']}</td></tr>
            <tr><td><strong>Results:</strong></td><td>{$data['results']}</td></tr>
            <tr><td><strong>Year:</strong></td><td>{$data['yearCompleted']}</td></tr>

            <tr><td colspan='2' style='background:#f3f4f6;'><strong>Preferences</strong></td></tr>
            <tr><td><strong>Courses:</strong></td><td>1. {$data['course1']}<br>2. {$data['course2']}<br>3. {$data['course3']}</td></tr>
            <tr><td><strong>Countries:</strong></td><td>1. {$data['country1']}<br>2. {$data['country2']}<br>3. {$data['country3']}</td></tr>

            <tr><td colspan='2' style='background:#f3f4f6;'><strong>Financials</strong></td></tr>
            <tr><td><strong>Budget:</strong></td><td>{$data['budget']}</td></tr>
            <tr><td><strong>Intake:</strong></td><td>{$data['intakeYear']}</td></tr>
        </table>

        <p><strong>Description:</strong><br>" . nl2br(htmlspecialchars($data['description'])) . "</p>
    </div>
    ";

    $mail->Body = $emailBody;
    $mail->AltBody = strip_tags($emailBody);

    $mail->send();
    echo json_encode(["success" => true, "message" => "Sent"]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Error: {$mail->ErrorInfo}"]);
}
?>