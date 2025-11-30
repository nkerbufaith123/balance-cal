function showscreen(id){
    document.querySelectorAll('.screen').forEach(s=> s.classlist.remove('active'));
    document.getElementById(id).classlist.add('active');
}
document.getElementById('update form').addEventListener('submit',e=>{
    e.preventDefault();
    showscreen('success');
});