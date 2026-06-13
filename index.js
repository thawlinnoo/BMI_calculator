document.getElementById("calculate").addEventListener("click", function(){
    let weight = Number(user_weight.value)
    let feet = Number(user_feet.value)
    let inches = Number(user_inches.value)

    const message_for_UnderWeight = "You are underweight. Consider improving your nutrition and maintaining a healthy lifestyle."
    const message_for_NormalWeight = "You have a healthy weight. Keep up the good work!"
    const message_for_OverWeight = "You are overweight. Regular exercise and a balanced diet may help improve your health."
    const message_for_Obesity = "Your BMI is in the obesity range. Consider consulting a healthcare professional for guidance."

    let bmi = calculate_bmi(weight, feet, inches)

    if (bmi < 18.5){
        document.getElementById("result").textContent = "Your BMI is " + bmi + ". " + message_for_UnderWeight
    } else if (bmi <25) {
        document.getElementById("result").textContent = "Your BMI is " + bmi + ". " + message_for_NormalWeight
    } else if (bmi < 30) {
        document.getElementById("result").textContent = "Your BMI is " + bmi + ". " + message_for_OverWeight
    } else {
        document.getElementById("result").textContent = "Your BMI is " + bmi + ". " + message_for_Obesity
    }


    

})





function calculate_bmi(weight, feet, inches){
    let bmi = 0
    let height = ((feet*12)+inches)*0.0254
    bmi = weight/(height**2)
    return bmi.toFixed(2)
}

const user_weight = document.getElementById("weight")
const user_feet = document.getElementById("feet")
const user_inches = document.getElementById("inches")



