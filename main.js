const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    icon: path.join(__dirname, 'favicon.png'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  win.loadFile('index.html');

  const menuTemplate = [
    {
      label: '파일',
      submenu: [
        {
          label: '새로 만들기',
          accelerator: 'Ctrl+N',
          click: () => {
            win.loadFile('index.html');
          }
        },
        {
          label: '평가서 작성',
          accelerator: 'Ctrl+I',
          click: () => {
            win.loadFile('interview.html');
          }
        },
        { type: 'separator' },
        {
          label: '종료',
          accelerator: 'Ctrl+Q',
          click: () => { 
            app.quit(); 
          }
        }
      ]
    },
    {
      label: '보기',
      submenu: [
        {
          label: '새로고침',
          accelerator: 'F5',
          click: () => {
            win.reload();
          }
        },
        {
          label: '개발자 도구',
          accelerator: 'F12',
          click: () => {
            win.webContents.toggleDevTools();
          }
        }
      ]
    },
    {
      label: '도움말',
      submenu: [
        {
          label: '사용 설명서',
          click: () => {
            win.loadFile('help.html');
          }
        },
        {
          label: '자주 묻는 질문',
          click: () => {
            win.loadFile('help-faq.html');
          }
        },
        { type: 'separator' },
        {
          label: '정보',
          click: () => {
            const { dialog } = require('electron');
            dialog.showMessageBox(win, {
              type: 'info',
              title: 'KAERI AP Helper',
              message: 'KAERI AP Helper v1.0.0',
              detail: '한국원자력연구원\n추가의정서 신고 도우미\n\n© 2025 KAERI'
            });
          }
        }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(menuTemplate);
  Menu.setApplicationMenu(menu);
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});