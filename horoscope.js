
//Adding document.querySelector to the check button
document.querySelector('#check').addEventListener('click', click)

//Give variables to #days and # months
let days = document.querySelector('#days')
let months = document.querySelector('#months')

//function

function click(){
let zodiac 
//let = months.value.toLowerCase()
// Aquarius (January 20 – February 18)
  if (days.value >= 20 && months.value.toLowerCase() === 'january'){
    zodiac = 'Aquarius'
  }else if (days.value <= 18 && months.value.toLowerCase() === 'february'){
    zodiac = 'Aquarius'
  }
  // Pisces (February 19 – March 20)
if(days.value >= 19 && months.value.toLowerCase() === 'february'){
    zodiac = 'Pisces'
}else if(days.value <= 20 && months.value.toLowerCase() === 'march'){
    zodiac = 'Pisces'
}
  // Aries (March 21 – April 19)
  if (days.value >= 21 && months.value.toLowerCase() === 'march'){
    zodiac = 'Aries'
  }else if (days.value <= 19 && months.value.toLowerCase() === 'april'){
    zodiac = 'Aries'
  }
// Taurus (April 20 – May 20)
  if(days.value  >= 20 && months.value.toLowerCase() === 'april'){
    zodiac = 'Taurus'
  }else if(days.value <= 20 && months.value.toLowerCase() === 'may'){
     zodiac = 'Taurus'
  }
// Gemini (May 21 – June 20)
if(days.value >= 21 && months.value.toLowerCase() === 'may'){
    zodiac = 'Gemini'
}else if(days.value <= 20 && months.value.toLowerCase() === 'june'){
    zodiac = 'Gemini'
}
// Cancer (June 21 – July 22)
if(days.value >= 21 && months.value.toLowerCase() === 'june'){
    zodiac = 'Cancer'
}else if(days.value <= 22 && months.value.toLowerCase() === 'july'){
   zodiac ='Cancer'
}
// Leo (July 23 – August 22)
if(days.value >= 23 && months.value.toLowerCase() === 'july'){
    zodiac = 'Leo'
}else if(days.value <=22 && months.value.toLowerCase() === 'august'){
    zodiac = 'Leo'
}
// Virgo (August 23 – September 22)
if(days.value >= 23 && months.value.toLowerCase() === 'august'){
    zodiac = 'Virgo'
}else if(days.value <= 22 && months.value.toLowerCase() === 'september'){
    zodiac = 'Virgo'
}
// Libra (September 23 – October 22)
if(days.value >= 23 && months.value.toLowerCase() === 'september'){
    zodiac = 'Libra'
}else if(days.value <= 22 && months.value.toLowerCase() === 'october'){
    zodiac = 'Libra'
}
// Scorpio (October 23 – November 21)
if(days.value >= 23 && months.value.toLowerCase() === 'october'){
    zodiac = 'Scorpio'
}else if(days.value <=21 && months.value.toLowerCase() === 'november'){
    zodiac = 'Scorpio'
}
// Sagittarius (November 22 – December 21)
if(days.value >= 22 && months.value.toLowerCase() === 'november'){
    zodiac = 'Sagittarius'
}else if(days.value <= 21 && months.value.toLowerCase() === 'december'){
    zodiac = 'Sagittarius'
}
// Capricorn (December 22 – January 19)
if(days.value >= 22 && months.value.toLowerCase() === 'december'){
    zodiac = 'Capricorn'
}else if(days.value <= 19 && months.value.toLowerCase() === 'january'){
    zodiac = 'Capricorn'
}

  //console.log(zodiac)
  console.log(months.value.toLowerCase(),'hello')
  document.querySelector('h2').innerText = zodiac
  
}












