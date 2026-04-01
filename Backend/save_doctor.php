<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database connection
$host = "localhost";
$user = "root";       // your DB username
$pass = "";           // your DB password
$dbname = "hospitelsystem";

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Database connection failed"]);
    exit();
}

// Get POST data
$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Invalid JSON data"]);
    exit();
}

// Validate required fields
$required = ['name', 'email', 'phone', 'gender', 'specialization', 'availability'];
foreach ($required as $field) {
    if (!isset($data[$field]) || empty($data[$field])) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Missing field: $field"]);
        exit();
    }
}

$name = $conn->real_escape_string($data['name']);
$email = $conn->real_escape_string($data['email']);
$phone = $conn->real_escape_string($data['phone']);
$gender = $conn->real_escape_string($data['gender']);
$specialization = $conn->real_escape_string($data['specialization']);
$availability = $data['availability']; // array of days

// Insert into doctors table
$sql = "INSERT INTO doctors (name, email, phone, gender, specialization) 
        VALUES ('$name', '$email', '$phone', '$gender', '$specialization')";

if ($conn->query($sql)) {
    $doctor_id = $conn->insert_id;

    // Insert availability
    $avail_sql = "INSERT INTO doctor_availability (doctor_id, available_day) VALUES ";
    $values = [];
    foreach ($availability as $day) {
        $day_clean = $conn->real_escape_string($day);
        $values[] = "($doctor_id, '$day_clean')";
    }
    $avail_sql .= implode(", ", $values);

    if ($conn->query($avail_sql)) {
        echo json_encode(["status" => "success", "message" => "Doctor added successfully"]);
    } else {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Doctor added but availability failed: " . $conn->error]);
    }
} else {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Failed to add doctor: " . $conn->error]);
}

$conn->close();
?>