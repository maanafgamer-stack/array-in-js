// bookedSeats=[]
// function registerSeats(length){
//     for 
//     seatNumber=parseInt(prompt("Enter seat number: "))

// }
bookedSeats=[]

function registeredSeats(length){
                for (let i=0 ; i<length ; i++){
                    seatNumber=parseInt(prompt("Enter the seat number you want to register:"))
                    if (bookedSeats.includes(seatNumber)){
                        alert("this seat is already booked")
                    }
                    else{
                        if (seatNumber>=0 && seatNumber<=100){
                            bookedSeats.push(seatNumber)
                        }
                        else{
                            alert("you entered out of range seat number")
                        }
                        
                    
                    }
   
                }
                confirm(`you registered ${length} seats`)

                
            }
            

function displaySeats(){
                if (bookedSeats.length!==0){
                    alert(bookedSeats)
                }
                
                else{
                    alert("theres no booked seats")
                }
                
            }
function addNewSeat(callback){

}

function cancelSeat(seatNumber){
    if (bookedSeats.includes(seatNumber)){
        bookedSeats.splice(seatNumber,1)

    }

}

            

do{
    choose=parseInt(prompt("Choose the service you need : \n 1 : Register bookedSeats \n 2 : Display Booked bookedSeats   \n 3 : Add New Booking   \n 4 : Cancel Booking   \n 5 : Exit"))
    
    switch(choose){
        case 1:
            numberOfRegister=parseInt(prompt("Enter the number of seats you want to register: "))
            registeredSeats(numberOfRegister)
            ;break;

            
                
            
            
        case 2:
            displaySeats()
            ;break;

        case 3:
    
            ;break;
        
        case 4:
            seatNumber=parseInt(prompt("Enter the seat number you want to delete"))
            cancelSeat(seatNumber)
            ;break;

        case 5:
            break
            ;break;
        
        default:
            alert("this is out of range")

            


    }
    }while (choose!==5)