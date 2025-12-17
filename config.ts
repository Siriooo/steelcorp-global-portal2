export const CONFIG = {
  // 系统集成链接
  LINKS: {
    OA: 'http://192.168.10.4:8086',
    MES: 'http://192.168.10.5:8060',
  },
  
  // API 配置
  API: {
    // 关键修改：允许空字符串作为 Base URL，实现相对路径请求
    // 如果环境变量未定义，则默认为空字符串 (即当前域名根目录)
    BASE_URL: import.meta.env.VITE_API_BASE_URL === undefined ? '' : (import.meta.env.VITE_API_BASE_URL as string),
    
    // 关键修改：上传地址也改为相对路径，走 Nginx 代理
    UPLOAD_URL: '/api/upload', 
  },

  // 认证配置
  AUTH: {
    USERNAME: 'admin',
    DEFAULT_PASSWORD: '123456', 
  },

  // 上传限制
  UPLOAD: {
    MAX_IMAGE_SIZE: 300 * 1024, // 300KB (Base64)
    MAX_PDF_SIZE: 500 * 1024,   // 500KB (Base64)
    MAX_VIDEO_SIZE: 1024 * 1024 * 1024, // 1GB (Server Upload)
    ERROR_MSG: '文件过大！'
  }
};
