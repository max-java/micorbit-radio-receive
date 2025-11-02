def on_received_number(receivedNumber):
    basic.show_number(receivedNumber)
    if 1 == receivedNumber:
        maqueen.motor_run(maqueen.Motors.ALL, maqueen.Dir.CW, 200)
    elif 2 == receivedNumber:
        maqueen.motor_run(maqueen.Motors.ALL, maqueen.Dir.CCW, 200)
    elif 3 == receivedNumber:
        maqueen.motor_run(maqueen.Motors.M1, maqueen.Dir.CCW, 50)
        maqueen.motor_run(maqueen.Motors.M2, maqueen.Dir.CW, 50)
    elif 4 == receivedNumber:
        maqueen.motor_run(maqueen.Motors.M1, maqueen.Dir.CW, 50)
        maqueen.motor_run(maqueen.Motors.M2, maqueen.Dir.CCW, 50)
    elif 5 == receivedNumber:
        maqueen.motor_run(maqueen.Motors.ALL, maqueen.Dir.CW, 200)
    elif 6 == receivedNumber:
        maqueen.motor_run(maqueen.Motors.ALL, maqueen.Dir.CCW, 200)
    elif 7 == receivedNumber:
        maqueen.motor_run(maqueen.Motors.M1, maqueen.Dir.CCW, 50)
        maqueen.motor_run(maqueen.Motors.M2, maqueen.Dir.CW, 50)
    elif 0 == receivedNumber:
        maqueen.motor_run(maqueen.Motors.M1, maqueen.Dir.CW, 50)
        maqueen.motor_run(maqueen.Motors.M2, maqueen.Dir.CCW, 50)
    elif 8 == receivedNumber:
        pass
    else:
        pass
    basic.pause(200)
    basic.clear_screen()
radio.on_received_number(on_received_number)

radio.set_group(1)