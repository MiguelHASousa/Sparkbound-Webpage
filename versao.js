// O único ficheiro a mudar quando sai uma versão nova.
// url vazia = instalador ainda não publicado: o botão leva às instruções e avisa.
const VERSAO = {
  versao: "1.1.0",
  windows: {
    arquivo: "Sparkbound-Setup-1.1.0.exe",
    tamanho: "116 MB",
    sha256: "ba128ebfda4ecab57f917ec93ee12b81c7eeb84b659771ee1e890e1ce13db939",
    url: "https://github.com/MiguelHASousa/Sparkbound-Webpage/releases/download/v1.1.0/Sparkbound-Setup-1.1.0.exe"
  },
  linux: {
    arquivo: "Sparkbound-Setup-1.1.0.run",
    tamanho: "110 MB",
    sha256: "77f0adc2211d45a9fd3ab100a2cd8a4dade2d3734dfb2cf27a8a346977add501",
    url: "https://github.com/MiguelHASousa/Sparkbound-Webpage/releases/download/v1.1.0/Sparkbound-Setup-1.1.0.run"
  },
  android: {
    arquivo: "Sparkbound-1.2.0.apk",
    tamanho: "122 MB",
    sha256: "",
    url: ""
  }
};
