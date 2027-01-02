; Instalador de Dino Studio para Windows. Se instala solo para la persona que lo abre, sin pedir permisos de administrador.
; Con -DSOLOPROGRAMA arma el actualizador: cambia solo las pantallas y el motor de un programa ya instalado, sin Electron ni FFmpeg.
; Instalarlo encima actualiza el programa. Los capítulos viven en Documentos\Dino Studio y nunca se tocan.
Unicode true
!include MUI2.nsh
!include FileFunc.nsh
Name "Dino Studio"
OutFile "${SALIDA}"
InstallDir "$LOCALAPPDATA\Programs\DinoStudio"
RequestExecutionLevel user
SetCompressor /SOLID lzma
SetCompressorDictSize 64
!define REG "Software\Microsoft\Windows\CurrentVersion\Uninstall\DinoStudio"
!define MUI_ICON "${ICONO}"
!define MUI_UNICON "${ICONO}"
!define MUI_FINISHPAGE_RUN "$INSTDIR\DinoStudio.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Abrir Dino Studio"
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Spanish"
VIProductVersion "${VERSION}.0.0"
VIAddVersionKey "ProductName" "Dino Studio"
VIAddVersionKey "FileDescription" "Instalador de Dino Studio"
VIAddVersionKey "FileVersion" "${VERSION}"
VIAddVersionKey "LegalCopyright" "Dino Studio"

; espera hasta 20 segundos a que el programa se cierre
!macro ESPERA
  StrCpy $R0 0
  ${DoWhile} ${FileExists} "$INSTDIR\DinoStudio.exe"
    ClearErrors
    FileOpen $R1 "$INSTDIR\DinoStudio.exe" a
    ${IfNot} ${Errors}
      FileClose $R1
      ${ExitDo}
    ${EndIf}
    IntOp $R0 $R0 + 1
    ${If} $R0 > 40
      MessageBox MB_OK|MB_ICONEXCLAMATION "Cierra Dino Studio y vuelve a intentarlo." /SD IDOK
      Abort
    ${EndIf}
    Sleep 500
  ${Loop}
!macroend

Section
  SetShellVarContext current
!ifdef SOLOPROGRAMA
  ${IfNot} ${FileExists} "$INSTDIR\DinoStudio.exe"
    MessageBox MB_OK|MB_ICONEXCLAMATION "Primero instala Dino Studio con DinoStudio-Instalar.exe. Este archivo solo actualiza el programa." /SD IDOK
    Abort
  ${EndIf}
!endif
  !insertmacro ESPERA
  RMDir /r "$INSTDIR\resources\app"
!ifdef SOLOPROGRAMA
  SetOutPath "$INSTDIR\resources\app"
  File /r "${CARPETA}/resources/app/*"
  SetOutPath "$INSTDIR"
!else
  RMDir /r "$INSTDIR\locales"
  RMDir /r "$INSTDIR\resources\ffmpeg"
  SetOutPath "$INSTDIR"
  File /r "${CARPETA}/*"
!endif
  WriteUninstaller "$INSTDIR\Desinstalar.exe"
  CreateShortCut "$DESKTOP\Dino Studio.lnk" "$INSTDIR\DinoStudio.exe"
  CreateShortCut "$SMPROGRAMS\Dino Studio.lnk" "$INSTDIR\DinoStudio.exe"
  WriteRegStr HKCU "${REG}" "DisplayName" "Dino Studio"
  WriteRegStr HKCU "${REG}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${REG}" "DisplayIcon" "$INSTDIR\DinoStudio.exe"
  WriteRegStr HKCU "${REG}" "UninstallString" '"$INSTDIR\Desinstalar.exe"'
  WriteRegDWORD HKCU "${REG}" "NoModify" 1
  WriteRegDWORD HKCU "${REG}" "NoRepair" 1
  ${GetParameters} $R2
  ClearErrors
  ${GetOptions} $R2 "/abrir" $R3
  ${IfNot} ${Errors}
    Exec '"$INSTDIR\DinoStudio.exe"'
  ${EndIf}
SectionEnd

Section Uninstall
  SetShellVarContext current
  ${IfNot} ${FileExists} "$INSTDIR\DinoStudio.exe"
    Abort
  ${EndIf}
  !insertmacro ESPERA
  RMDir /r "$INSTDIR"
  Delete "$DESKTOP\Dino Studio.lnk"
  Delete "$SMPROGRAMS\Dino Studio.lnk"
  DeleteRegKey HKCU "${REG}"
SectionEnd
