<?php
//collect the data
$Name = $_POST['Name'];
$phoneNumber = $_POST['phoneNumber'];
$Email = $_POST['Email'];
$Yourmessage = $_POST['Yourmessage'];

// create connection to databases
$dbHost ="localhost";
$dbName ="rent";
$dbUser ="root";
$dbpass="";
$connection = mysqli_connect($dbHost, $dbUser, $dbpass, $dbName);
 
//write sql statement
$sql = "INSERT INTO rent (Name, phoneNumber, Email, Yourmessage) 
VALUES ('$Name','$phoneNumber','$Email','$Yourmessage')";

//execute the query
$res = mysqli_query($connection, $sql);
if($res) {
    echo "successfull";
} else {
    echo "failed to insert record" .mysgli_error($conection);
}

?>

