radio.onReceivedNumber(function (receivedNumber) {
    basic.showNumber(receivedNumber)
    if (1 == receivedNumber) {
        maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CW, 200)
    } else if (2 == receivedNumber) {
        maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CCW, 200)
    } else if (3 == receivedNumber) {
        maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CCW, 50)
        maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CW, 50)
    } else if (4 == receivedNumber) {
        maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CW, 50)
        maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CCW, 50)
    } else if (5 == receivedNumber) {
        maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CW, 200)
    } else if (6 == receivedNumber) {
        maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CCW, 200)
    } else if (7 == receivedNumber) {
        maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CCW, 50)
        maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CW, 50)
    } else if (0 == receivedNumber) {
        maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CW, 50)
        maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CCW, 50)
    } else if (8 == receivedNumber) {
    	
    } else {
    	
    }
    basic.pause(200)
    basic.clearScreen()
})
radio.setGroup(1)
