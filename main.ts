radio.onReceivedValue(function (name, value) {
    if (name == "x") {
        neZha.setMotorSpeed(neZha.MotorList.M1, value)
    } else {
        neZha.setServoAngel(neZha.ServoTypeList._360, neZha.ServoList.S1, value)
    }
})
basic.showNumber(1)
radio.setGroup(1)
