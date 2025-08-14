import './index.css'
const UserInfo = props=>{
    return(
        <div className='user-info-container'>
            <img src='https://assets.ccbp.in/frontend/react-js/profile-img.png' alt='profile' className='user-profile-img'/>
            <h2 className='user-name'>Wade Warren</h2>
            <p className='user-designation'>Software developer at UK</p>
        </div>
    )
}
export default UserInfo