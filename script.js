const reelsData = [
  {
    video: "./reels/video1.mp4",
    likeCount: 1243,
    isLiked: false,
    commentCount: 132,
    shareCount: 48,
    userName: "code_with_aryan",
    userProfile: "https://plus.unsplash.com/premium_photo-1673758905770-a62f4309c43c?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bW9kZWx8ZW58MHx8MHx8fDA%3D",
    caption: "POV: Your code works on the first try 😎",
    isFollow: false
  },
  {
    video: "./reels/video2.mp4",
    likeCount: 9821,
    isLiked: true,
    commentCount: 410,
    shareCount: 212,
    userName: "travelwithneha",
    userProfile: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW9kZWx8ZW58MHx8MHx8fDA%3D",
    caption: "This place doesn’t feel real 🌄✨",
    isFollow: true
  },
  {
    video: "./reels/video3.mp4",
    likeCount: 432,
    isLiked: false,
    commentCount: 29,
    shareCount: 7,
    userName: "gym_freak_ravi",
    userProfile: "https://plus.unsplash.com/premium_photo-1682095757120-c9abb908ed60?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bW9kZWx8ZW58MHx8MHx8fDA%3D",
    caption: "Consistency > Motivation 💪",
    isFollow: false
  },
  {
    video: "./reels/video4.mp4",
    likeCount: 15670,
    isLiked: true,
    commentCount: 890,
    shareCount: 540,
    userName: "foodie_diaries",
    userProfile: "https://images.unsplash.com/photo-1564485377539-4af72d1f6a2f?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bW9kZWx8ZW58MHx8MHx8fDA%3D",
    caption: "Street food that hits different 🤤🔥",
    isFollow: true
  },
  {
    video: "./reels/video5.mp4",
    likeCount: 2980,
    isLiked: false,
    commentCount: 143,
    shareCount: 65,
    userName: "art.by.sana",
    userProfile: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1vZGVsfGVufDB8fDB8fHww",
    caption: "Turning imagination into art 🎨",
    isFollow: false
  },
  {
    video: "./reels/video6.mp4",
    likeCount: 8754,
    isLiked: true,
    commentCount: 612,
    shareCount: 331,
    userName: "tech.explained",
    userProfile: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fG1vZGVsfGVufDB8fDB8fHww",
    caption: "AI won’t replace you, but AI users will 🤖",
    isFollow: true
  },
  {
    video: "./reels/video7.mp4",
    likeCount: 210,
    isLiked: false,
    commentCount: 18,
    shareCount: 4,
    userName: "lofi.vibes",
    userProfile: "https://images.unsplash.com/photo-1516726817505-f5ed825624d8?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fG1vZGVsfGVufDB8fDB8fHww",
    caption: "Late night coding with lofi beats 🌙🎧",
    isFollow: false
  },
  {
    video: "./reels/video8.mp4",
    likeCount: 19340,
    isLiked: true,
    commentCount: 1023,
    shareCount: 780,
    userName: "fashionhub",
    userProfile: "https://images.unsplash.com/photo-1526510747491-58f928ec870f?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fG1vZGVsfGVufDB8fDB8fHww",
    caption: "Minimal outfits > loud brands ✨",
    isFollow: true
  },
  {
    video: "./reels/video9.mp4",
    likeCount: 654,
    isLiked: false,
    commentCount: 54,
    shareCount: 21,
    userName: "daily_motivation",
    userProfile: "https://images.unsplash.com/photo-1524502397800-2eeaad7c3fe5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    caption: "One day or day one. You decide 🔥",
    isFollow: false
  },
  {
    video: "./reels/video10.mp4",
    likeCount: 11200,
    isLiked: true,
    commentCount: 742,
    shareCount: 389,
    userName: "cinema_frames",
    userProfile: "https://plus.unsplash.com/premium_photo-1664464229692-44046bfd6b7d?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fG1vZGVsfGVufDB8fDB8fHww",
    caption: "Every frame tells a story 🎬",
    isFollow: true
  }
];

let allreels=document.querySelector('.all-reels');
function addData(){
    let sum='';
reelsData.forEach(function(ele,idx){
    sum=sum+`<div class="reel">
                <video autoplay muted loop  src="${ele.video}"></video>
                <div class="bottom">
                    <div class="user">
                        <img src="${ele.userProfile}" alt="">
                        <h2>${ele.userName}</h2>
                        <button id="${idx}"class="subs">${ele.isFollow==true?"unsubscribe":"subscribe"}</button>
                    </div>
                    <h4 class="caption">${ele.caption}</h4>
                </div>
                <div class="right">
                    <div id="${idx}"class="like">
                        <h2 class="like-icon" >${ele.isLiked==true?'<i id="love" class="ri-heart-fill"></i>':'<i class="ri-heart-line"></i>'}</h2>
                        <h4 >${ele.likeCount}</h4>
                    </div>
                    <div class="comment">
                        <h2 class="comment-icon"><i class="ri-chat-3-line"></i></h2>
                        <h4>${ele.commentCount}</h4>
                    </div>
                    <div class="share">
                        <h2 class="share-icon"><i class="ri-share-forward-line"></i></h2>
                        <h4>${ele.shareCount}</h4>
                    </div>
                    <div class="menu">
                        <h2 class="menu-icon"><i class="ri-more-2-fill"></i></h2>
                    </div>

                </div>
            </div>`

})
allreels.innerHTML=sum;
}
addData();

allreels.addEventListener('click',function(dets){
if(dets.target.className=='like'){
    if(reelsData[dets.target.id].isLiked==true){
        reelsData[dets.target.id].likeCount--;
    reelsData[dets.target.id].isLiked=false;
    }
    else{
        reelsData[dets.target.id].likeCount++;
    reelsData[dets.target.id].isLiked=true;
    }
    
}
if(dets.target.className=='subs'){
    if(reelsData[dets.target.id].isFollow == true)
    reelsData[dets.target.id].isFollow=false;
    else reelsData[dets.target.id].isFollow=true;
}
addData();
})
