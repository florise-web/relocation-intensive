/* Dina's 2027 method, confirmed 17 Dec 2026.
   Day + birth month reduces to one digit; then add the year digit sum.
   Monthly and daily cycles reduce only when above 22. */
(function(root){
  const digits=n=>String(n).split('').reduce((sum,c)=>sum+Number(c),0);
  const reduce22=n=>{while(n>22)n=digits(n);return n};
  const reduce9=n=>{while(n>9)n=digits(n);return n};
  const personalYear=(day,month,year=2027)=>reduce22(reduce9(day+month)+reduce22(digits(year)));
  const personalMonth=(yearNumber,calendarMonth)=>reduce22(yearNumber+calendarMonth);
  const personalDay=(day,month,date)=>reduce22(personalMonth(personalYear(day,month,date.getFullYear()),date.getMonth()+1)+date.getDate());
  const validBirthday=(day,month)=>Number.isInteger(day)&&Number.isInteger(month)&&month>=1&&month<=12&&day>=1&&day<=[31,29,31,30,31,30,31,31,30,31,30,31][month-1];
  root.DINA_MATH=Object.freeze({digits,reduce22,reduce9,personalYear,personalMonth,personalDay,validBirthday});
})(typeof window==='undefined'?globalThis:window);
