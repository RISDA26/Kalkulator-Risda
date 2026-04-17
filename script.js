let display=document.getElementById("display");

/* ================= KALKULATOR ================= */

function append(val){
display.value+=val;
}

function clearDisplay(){
display.value="";
}

function deleteLast(){
display.value=display.value.slice(0,-1);
}

function percent(){
display.value=eval(display.value)/100;
}

function calculate(){
try{
display.value=eval(display.value);
}catch{
display.value="Error";
}
}

/* ================= ANGKA HURUF → ANGKA ================= */

function kataKeAngka(text){

text=text.toLowerCase();

const angka={
"nol":0,"satu":1,"dua":2,"tiga":3,"empat":4,"lima":5,
"enam":6,"tujuh":7,"delapan":8,"sembilan":9,
"sepuluh":10,"sebelas":11
};

let words=text.split(" ");
let total=0;
let current=0;

words.forEach(word=>{

if(angka[word]!=undefined){
current+=angka[word];
}
else if(word==="belas"){
current+=10;
}
else if(word==="puluh"){
current*=10;
}
else if(word==="ratus"){
current*=100;
}
else if(word==="seratus"){
current+=100;
}
else if(word==="ribu"){
current*=1000;
}
else if(word==="seribu"){
current+=1000;
}

});

total+=current;
return total;
}

/* ================= NLP CERITA ================= */

function prosesNLP(){

let input=document
.getElementById("nlpInput")
.value.toLowerCase();

/* IDENTITAS */
if(input.includes("siapa namamu")){
display.value="Nama saya Kalkulator Risda";
return;
}

/* ===== KONVERSI ANGKA HURUF ===== */
let kata=input.split(" ");

kata.forEach(k=>{
let nilai=kataKeAngka(k);
if(nilai>0){
input=input.replace(k,nilai);
}
});

/* AMBIL SEMUA ANGKA */
let regex=/(\d+)/g;
let match;
let hasil=0;
let pertama=true;

while((match=regex.exec(input))!==null){

let angkaSekarang=parseInt(match[0]);
let sebelum=input.substring(0,match.index);

/* OPERASI */
if(pertama){
hasil=angkaSekarang;
pertama=false;
}
else if(
sebelum.includes("jual")||
sebelum.includes("beri")||
sebelum.includes("memberikan")||
sebelum.includes("dipinjam")||
sebelum.includes("hilang")||
sebelum.includes("kurang")||
sebelum.includes("pergi")
){
hasil-=angkaSekarang;
}
else if(sebelum.includes("bagi")){
hasil/=angkaSekarang;
}
else if(
sebelum.includes("setiap")||
sebelum.includes("masing")||
sebelum.includes("tiap")
){
hasil*=angkaSekarang;
}
else{
hasil+=angkaSekarang;
}
}

/* DETEKSI OBJEK */
let objek="";

if(input.includes("mobil")) objek=" mobil";
else if(input.includes("buku")) objek=" buku";
else if(input.includes("apel")) objek=" apel";
else if(input.includes("motor")) objek=" motor";
else if(input.includes("permen")) objek=" permen";
else if(input.includes("pensil")) objek=" pensil";
else if(input.includes("telur")) objek=" telur";

display.value=hasil+objek;
}