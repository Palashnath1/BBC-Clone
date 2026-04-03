function openMenu(){
    // console.log('jjjj');
    document.getElementById('mobileMenu').style.left='0';
    document.body.style.overflow="hidden";

}
function closeMenu(){
    // console.log('jjjj');
    document.getElementById('mobileMenu').style.left='-100%';
    document.body.style.overflow="auto";

}
function openSearch() {
    const searchBar = document.getElementById("inputSearch");
    searchBar.style.display = "flex";
}

function closeSearch() {
    const searchBar = document.getElementById("inputSearch");
    searchBar.style.display = "none";
}