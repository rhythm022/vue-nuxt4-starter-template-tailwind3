/**
 * 隐私信息脱敏工具函数
 */

/**
 * 脱敏手机号：中间4位用*隐藏 (如 123****5678)
 */
export function maskPhone(phone: string): string {
  if (!phone) return phone;
  return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
}

/**
 * 脱敏邮箱：保留前3位后5位，中间用*隐藏
 */
export function maskEmail(email: string): string {
  if (!email) return email;
  const [username, domain] = email.split('@');
  if (username.length <= 6) {
    // 如果用户名少于等于6位，保留前3位，中间用*
    const maskedUsername = username.length > 3 
      ? username.substring(0, 3) + '*'.repeat(username.length - 3) 
      : username;
    return `${maskedUsername}@${domain}`;
  } else {
    // 如果用户名多于6位，保留前3位和后3位，中间用*
    const front = username.substring(0, 3);
    const back = username.substring(username.length - 3);
    const masked = front + '***' + back;
    return `${masked}@${domain}`;
  }
}

/**
 * 脱敏姓名：隐藏中间一个字 (如 张*伟)
 */
export function maskName(name: string): string {
  if (!name) return name;
  if (name.length <= 2) {
    // 如果只有两个字，只显示第一个字
    return name.charAt(0) + '*';
  } else {
    // 如果三个或更多字，隐藏中间的字
    const first = name.charAt(0);
    const last = name.slice(-1);
    const middle = '*'.repeat(Math.max(1, name.length - 2));
    return first + middle + last;
  }
}

/**
 * 脱敏证件号码：仅显示前4位和后4位，中间用*代替
 */
export function maskIdCard(idCard: string): string {
  if (!idCard) return idCard;
  if (idCard.length < 8) return idCard;
  const front = idCard.substring(0, 4);
  const back = idCard.substring(idCard.length - 4);
  const masked = '*'.repeat(idCard.length - 8);
  return front + masked + back;
}

/**
 * 脱敏地址：仅显示前3个字符和后3个字符，中间用*代替
 */
export function maskAddress(address: string): string {
  if (!address) return address;
  if (address.length <= 6) return address;
  const front = address.substring(0, 3);
  const back = address.substring(address.length - 3);
  const masked = '*'.repeat(address.length - 6);
  return front + masked + back;
}
