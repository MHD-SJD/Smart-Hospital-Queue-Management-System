<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// ================= DB CONNECTION =================
$host = "localhost";
$user = "root";
$pass = "";
$db   = "hospitelsystem";

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    echo json_encode([
        "status" => "error",
        "message" => "Database connection failed"
    ]);
    exit();
}

// ================= GET JSON INPUT =================
$data = json_decode(file_get_contents("php://input"), true);

// ================= VALIDATION =================
if (
    !isset($data['name']) ||
    !isset($data['age']) ||
    !isset($data['gender']) ||
    !isset($data['diseas']) ||
    !isset($data['emergency_level']) ||
    !isset($data['paction_id']) ||
    !isset($data['action_datetime'])
) {
    echo json_encode([
        "status" => "error",
        "message" => "Missing required fields (name, age, gender, diseas, emergency_level, paction_id, action_datetime)"
    ]);
    exit();
}

// ================= SANITIZE =================
$name = $conn->real_escape_string($data['name']);
$age = (int)$data['age'];
$gender = $conn->real_escape_string($data['gender']);
$diseas = $conn->real_escape_string($data['diseas']);
$emergency = $conn->real_escape_string($data['emergency_level']);
$paction_id = $conn->real_escape_string($data['paction_id']);
$action_datetime = $conn->real_escape_string($data['action_datetime']);

$doctor = isset($data['recommended_doctor']) 
    ? $conn->real_escape_string($data['recommended_doctor']) 
    : "";

$note = isset($data['additional_note']) 
    ? $conn->real_escape_string($data['additional_note']) 
    : "";

// ================= INSERT QUERY =================
$sql = "INSERT INTO patient 
(name, gender, age, diseas, emergency_level, recommended_doctor, additional_note, paction_id, action_datetime)
VALUES 
('$name', '$gender', $age, '$diseas', '$emergency', '$doctor', '$note', '$paction_id', '$action_datetime')";

if ($conn->query($sql)) {
    echo json_encode([
        "status" => "success",
        "message" => "Patient saved successfully",
        "insert_id" => $conn->insert_id
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "message" => "Insert failed",
        "error" => $conn->error
    ]);
}

$conn->close();
?>