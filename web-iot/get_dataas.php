<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "baocao_iot";
$port = 3309;

$conn = new mysqli($servername, $username, $password, $dbname, $port);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$date = $_GET['date'];

$sql = "SELECT ngay, giatri FROM anhsang WHERE DATE(ngay) = '$date'";
$result = $conn->query($sql);

$data = [];
if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $data[] = ['ngay' => $row['ngay'], 'giatri' => $row['giatri']];
    }
}

$conn->close();

echo json_encode($data);
?>
