
let school = [
    {
    name: 'Kerme-too', // unknow
    year: '2000' // 0000
},
{
    name: 'Kerme-too',
    document: true // false
},
{
    name: 'Kerme-too',
    count_schoolBoy: 40 // 0
}
];

school.forEach(({ 
name, 
year = '0000', 
document = false, 
count_schoolBoy = 0 
}) => {
console.log(`Name: ${name ?? 'Unknown'}`);
console.log(`Year: ${year ?? '0000'}`);
console.log(`Document: ${document ?? false}`);
console.log(`Count School Boy: ${count_schoolBoy ?? 0}`);
});