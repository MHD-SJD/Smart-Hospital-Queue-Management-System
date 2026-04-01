<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$conn = new mysqli("localhost", "root", "", "hospitelsystem");

if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode([]);
    exit;
}

// Fetch doctors with their availability concatenated
$sql = "SELECT d.*, GROUP_CONCAT(da.available_day) as availability_list
        FROM doctors d
        LEFT JOIN doctor_availability da ON d.doctor_id = da.doctor_id
        GROUP BY d.doctor_id
        ORDER BY d.doctor_id DESC";

$result = $conn->query($sql);
$doctors = [];

while ($row = $result->fetch_assoc()) {
    // Generate some mock stats for the UI (Load, Status) since they aren't in DB yet
    $row['load'] = rand(10, 95);
    $row['status'] = (rand(0, 10) > 3) ? 'Available' : 'Busy';
    $row['availability'] = $row['availability_list'] ? explode(',', $row['availability_list']) : [];
    $doctors[] = $row;
}

echo json_encode($doctors);

$conn->close();
?>
