Attribute VB_Name = "SimPhongThuy"
Option Explicit

Private Const APP_NAME As String = "Sim Phong Thuy"
Private Const RESULT_SHEET_NAME As String = "PhongThuy_KetQua"

' Ribbon callback
Public Sub SPT_Ribbon_PhanTich(control As IRibbonControl)
    SimPhongThuy_PhanTich
End Sub

' === UDF Functions ===
Public Function SPT_ChuanHoa(ByVal sdt As String) As String
    SPT_ChuanHoa = ChuanHoaSo(CStr(sdt))
End Function
Public Function SPT_MenhSim(ByVal sdt As String) As String
    Dim s As String: s = ChuanHoaSo(CStr(sdt))
    If Len(s) = 0 Then Exit Function
    SPT_MenhSim = MenhVN(TinhMenh(s))
End Function
Public Function SPT_TenQue(ByVal sdt As String) As String
    Dim s As String: s = ChuanHoaSo(CStr(sdt))
    If Len(s) = 0 Then Exit Function
    Dim tq As Long, hq As Long: TinhQuai s, tq, hq
    SPT_TenQue = LayTenQueVN(tq, hq)
End Function
Public Function SPT_CatHung(ByVal sdt As String) As String
    Dim s As String: s = ChuanHoaSo(CStr(sdt))
    If Len(s) = 0 Then Exit Function
    Dim tq As Long, hq As Long: TinhQuai s, tq, hq
    SPT_CatHung = CatHungVN(LayCH(tq, hq))
End Function
Public Function SPT_NangLuong(ByVal sdt As String) As String
    Dim s As String: s = ChuanHoaSo(CStr(sdt))
    If Len(s) = 0 Then Exit Function
    Dim tq As Long, hq As Long: TinhQuai s, tq, hq
    If LayCH(tq, hq) = 4 Then SPT_NangLuong = "Y" & ChrW(7871) & "u" Else SPT_NangLuong = "OK"
End Function

' === MAIN SUB ===
Public Sub SimPhongThuy_PhanTich()
    Dim rngInput As Range, srcWs As Worksheet, wb As Workbook, wsR As Worksheet
    Dim lastRow As Long, r As Long, outRow As Long, processedCount As Long
    Dim sdt As String, sc As String
    Dim tq As Long, hq As Long, menhCode As Long, chCode As Long
    Dim prevCalc As Long, prevScr As Boolean, prevEv As Boolean
    On Error GoTo ErrH
    On Error Resume Next
    Set rngInput = Application.InputBox(VNPrompt(), APP_NAME, Selection.Address, Type:=8)
    On Error GoTo ErrH
    If rngInput Is Nothing Then Exit Sub
    Set srcWs = rngInput.Worksheet: Set wb = srcWs.Parent
    lastRow = srcWs.Cells(srcWs.Rows.Count, rngInput.Column).End(xlUp).Row
    If lastRow < 2 Then MsgBox "Kh" & ChrW(244) & "ng c" & ChrW(243) & " d" & ChrW(7919) & " li" & ChrW(7879) & "u.", vbExclamation, APP_NAME: Exit Sub
    prevCalc = Application.Calculation: prevScr = Application.ScreenUpdating: prevEv = Application.EnableEvents
    Application.Calculation = xlCalculationManual: Application.ScreenUpdating = False: Application.EnableEvents = False
    Set wsR = GetOrCreateSheet(wb, RESULT_SHEET_NAME)
    WriteHeaders wsR
    outRow = 2
    Dim col As Long: col = rngInput.Column
    For r = 2 To lastRow
        sdt = Trim(CStr(srcWs.Cells(r, col).Value))
        If Len(sdt) = 0 Then GoTo NR
        sc = ChuanHoaSo(sdt): If Len(sc) = 0 Then GoTo NR
        menhCode = TinhMenh(sc): TinhQuai sc, tq, hq: chCode = LayCH(tq, hq)
        wsR.Cells(outRow, 1).NumberFormat = "@"
        wsR.Cells(outRow, 1).Value = Mid(sc, 2)
        wsR.Cells(outRow, 2).Value = MenhVN(menhCode)
        wsR.Cells(outRow, 3).Value = LayTenQueVN(tq, hq)
        wsR.Cells(outRow, 4).Value = CatHungVN(chCode)
        If chCode = 4 Then wsR.Cells(outRow, 5).Value = "Y" & ChrW(7871) & "u" Else wsR.Cells(outRow, 5).Value = "OK"
        FormatRow wsR, outRow, menhCode, chCode
        outRow = outRow + 1: processedCount = processedCount + 1
NR:
    Next r
    FormatTable wsR, outRow - 1
    wsR.Activate: wsR.Range("A1").Select
    Application.Calculation = prevCalc: Application.ScreenUpdating = True: Application.EnableEvents = prevEv
    MsgBox ChrW(272) & ChrW(227) & " ph" & ChrW(226) & "n t" & ChrW(237) & "ch " & processedCount & " s" & ChrW(7889) & ".", vbInformation, APP_NAME
    Exit Sub
ErrH:
    Application.ScreenUpdating = True: Application.EnableEvents = True
    MsgBox "L" & ChrW(7895) & "i: " & Err.Description, vbCritical, APP_NAME
End Sub

' === VIETNAMESE STRING HELPERS ===
Private Function VNPrompt() As String
    VNPrompt = "Ch" & ChrW(7885) & "n c" & ChrW(7897) & "t ch" & ChrW(7913) & "a s" & ChrW(7889) & " " & ChrW(273) & "i" & ChrW(7879) & "n tho" & ChrW(7841) & "i:"
End Function

Private Function MenhVN(ByVal code As Long) As String
    Select Case code
        Case 1: MenhVN = "Th" & ChrW(7911) & "y"
        Case 2: MenhVN = "Th" & ChrW(7893)
        Case 3: MenhVN = "M" & ChrW(7897) & "c"
        Case 4: MenhVN = "Kim"
        Case 5: MenhVN = "H" & ChrW(7887) & "a"
    End Select
End Function

Private Function CatHungVN(ByVal code As Long) As String
    Select Case code
        Case 1: CatHungVN = ChrW(272) & ChrW(7841) & "i C" & ChrW(225) & "t"
        Case 2: CatHungVN = "C" & ChrW(225) & "t"
        Case 3: CatHungVN = "B" & ChrW(236) & "nh H" & ChrW(242) & "a"
        Case 4: CatHungVN = "Hung"
    End Select
End Function

' Tuong names: Thien, Trach, Hoa, Loi, Phong, Thuy, Son, Dia
Private Function TuongVN(ByVal idx As Long) As String
    Select Case idx
        Case 1: TuongVN = "Thi" & ChrW(234) & "n"
        Case 2: TuongVN = "Tr" & ChrW(7841) & "ch"
        Case 3: TuongVN = "H" & ChrW(7887) & "a"
        Case 4: TuongVN = "L" & ChrW(244) & "i"
        Case 5: TuongVN = "Phong"
        Case 6: TuongVN = "Th" & ChrW(7911) & "y"
        Case 7: TuongVN = "S" & ChrW(417) & "n"
        Case 8: TuongVN = ChrW(272) & ChrW(7883) & "a"
    End Select
End Function

' Thuan + quai name
Private Function QuaiVN(ByVal idx As Long) As String
    Dim thu As String: thu = "Thu" & ChrW(7847) & "n "
    Select Case idx
        Case 1: QuaiVN = thu & "C" & ChrW(224) & "n"
        Case 2: QuaiVN = thu & ChrW(272) & "o" & ChrW(224) & "i"
        Case 3: QuaiVN = thu & "Ly"
        Case 4: QuaiVN = thu & "Ch" & ChrW(7845) & "n"
        Case 5: QuaiVN = thu & "T" & ChrW(7889) & "n"
        Case 6: QuaiVN = thu & "Kh" & ChrW(7843) & "m"
        Case 7: QuaiVN = thu & "C" & ChrW(7845) & "n"
        Case 8: QuaiVN = thu & "Kh" & ChrW(244) & "n"
    End Select
End Function

Private Function LayTenQueVN(ByVal tq As Long, ByVal hq As Long) As String
    If tq = hq Then
        LayTenQueVN = QuaiVN(tq): Exit Function
    End If
    LayTenQueVN = TuongVN(tq) & " " & TuongVN(hq) & " " & TenRiengVN(tq, hq)
End Function

Private Function TenRiengVN(ByVal tq As Long, ByVal hq As Long) As String
    Dim idx As Long: idx = (tq - 1) * 8 + hq
    Select Case idx
        Case 2: TenRiengVN = "L" & ChrW(253)
        Case 3: TenRiengVN = ChrW(272) & ChrW(7891) & "ng Nh" & ChrW(226) & "n"
        Case 4: TenRiengVN = "V" & ChrW(244) & " V" & ChrW(7885) & "ng"
        Case 5: TenRiengVN = "C" & ChrW(7845) & "u"
        Case 6: TenRiengVN = "T" & ChrW(7909) & "ng"
        Case 7: TenRiengVN = ChrW(272) & ChrW(7897) & "n"
        Case 8: TenRiengVN = "B" & ChrW(297)
        Case 9: TenRiengVN = "Qu" & ChrW(7843) & "i"
        Case 11: TenRiengVN = "Khu" & ChrW(234)
        Case 12: TenRiengVN = "Quy Mu" & ChrW(7897) & "i"
        Case 13: TenRiengVN = "Trung Phu"
        Case 14: TenRiengVN = "Ti" & ChrW(7871) & "t"
        Case 15: TenRiengVN = "T" & ChrW(7893) & "n"
        Case 16: TenRiengVN = "L" & ChrW(226) & "m"
        Case 17: TenRiengVN = ChrW(272) & ChrW(7841) & "i H" & ChrW(7919) & "u"
        Case 18: TenRiengVN = "C" & ChrW(225) & "ch"
        Case 20: TenRiengVN = "Ph" & ChrW(7879) & " H" & ChrW(7841) & "p"
        Case 21: TenRiengVN = ChrW(272) & ChrW(7881) & "nh"
        Case 22: TenRiengVN = "V" & ChrW(7883) & " T" & ChrW(7871)
        Case 23: TenRiengVN = "L" & ChrW(7919)
        Case 24: TenRiengVN = "T" & ChrW(7845) & "n"
        Case 25: TenRiengVN = ChrW(272) & ChrW(7841) & "i Tr" & ChrW(225) & "ng"
        Case 26: TenRiengVN = "Quy Mu" & ChrW(7897) & "i"
        Case 27: TenRiengVN = "Phong"
        Case 29: TenRiengVN = "H" & ChrW(7857) & "ng"
        Case 30: TenRiengVN = "Gi" & ChrW(7843) & "i"
        Case 31: TenRiengVN = "Ti" & ChrW(7875) & "u Qu" & ChrW(225)
        Case 32: TenRiengVN = "D" & ChrW(7921)
        Case 33: TenRiengVN = "Ti" & ChrW(7875) & "u S" & ChrW(250) & "c"
        Case 34: TenRiengVN = "Trung Phu"
        Case 35: TenRiengVN = "Gia Nh" & ChrW(226) & "n"
        Case 36: TenRiengVN = ChrW(205) & "ch"
        Case 38: TenRiengVN = "Ho" & ChrW(225) & "n"
        Case 39: TenRiengVN = "Ti" & ChrW(7879) & "m"
        Case 40: TenRiengVN = "Quan"
        Case 41: TenRiengVN = "Nhu"
        Case 42: TenRiengVN = "Ti" & ChrW(7871) & "t"
        Case 43: TenRiengVN = "K" & ChrW(253) & " T" & ChrW(7871)
        Case 44: TenRiengVN = "Thu" & ChrW(7847) & "n"
        Case 45: TenRiengVN = "T" & ChrW(7881) & "nh"
        Case 47: TenRiengVN = "Ki" & ChrW(7875) & "n"
        Case 48: TenRiengVN = "S" & ChrW(432)
        Case 49: TenRiengVN = ChrW(272) & ChrW(7841) & "i S" & ChrW(250) & "c"
        Case 50: TenRiengVN = "T" & ChrW(7893) & "n"
        Case 51: TenRiengVN = "B" & ChrW(297)
        Case 52: TenRiengVN = "Di"
        Case 53: TenRiengVN = "C" & ChrW(7893)
        Case 54: TenRiengVN = "M" & ChrW(244) & "ng"
        Case 56: TenRiengVN = "Khi" & ChrW(234) & "m"
        Case 57: TenRiengVN = "Th" & ChrW(225) & "i"
        Case 58: TenRiengVN = "L" & ChrW(226) & "m"
        Case 59: TenRiengVN = "Minh Di"
        Case 60: TenRiengVN = "Ph" & ChrW(7909) & "c"
        Case 61: TenRiengVN = "Th" & ChrW(259) & "ng"
        Case 62: TenRiengVN = "T" & ChrW(7927)
        Case 63: TenRiengVN = "B" & ChrW(225) & "c"
    End Select
End Function

' === CORE CALCULATIONS (internal codes) ===
' Menh: 1=Thuy, 2=Tho, 3=Moc, 4=Kim, 5=Hoa
Private Function TinhMenh(ByVal sdt As String) As Long
    Dim tong As Long, i As Long, t2 As Long, tmp As String
    For i = 1 To Len(sdt): tong = tong + CLng(Mid(sdt, i, 1)): Next i
    Do While tong >= 10
        t2 = 0: tmp = CStr(tong)
        For i = 1 To Len(tmp): t2 = t2 + CLng(Mid(tmp, i, 1)): Next i
        tong = t2
    Loop
    Select Case tong
        Case 0, 1: TinhMenh = 1
        Case 2, 5, 8: TinhMenh = 2
        Case 3, 4: TinhMenh = 3
        Case 6, 7: TinhMenh = 4
        Case 9: TinhMenh = 5
    End Select
End Function

Private Sub TinhQuai(ByVal sdt As String, ByRef tq As Long, ByRef hq As Long)
    Dim i As Long, s1 As Long, s2 As Long
    For i = 1 To 5: s1 = s1 + CLng(Mid(sdt, i, 1)): Next i
    For i = 6 To 10: s2 = s2 + CLng(Mid(sdt, i, 1)): Next i
    tq = s1 Mod 8: If tq = 0 Then tq = 8
    hq = s2 Mod 8: If hq = 0 Then hq = 8
End Sub

' CatHung: 1=Dai Cat, 2=Cat, 3=Binh Hoa, 4=Hung
Private Function LayCH(ByVal tq As Long, ByVal hq As Long) As Long
    Dim idx As Long: idx = (tq - 1) * 8 + hq
    Select Case idx
        Case 1, 15, 17, 27, 32, 35, 36, 43, 56, 57, 64: LayCH = 1
        Case 6, 8, 11, 13, 14, 26, 44, 47, 59, 63: LayCH = 4
        Case 4, 5, 7, 18, 22, 23, 31, 33, 38, 42, 46, 50, 53, 54, 62: LayCH = 3
        Case Else: LayCH = 2
    End Select
End Function

Private Function ChuanHoaSo(ByVal raw As String) As String
    Dim s As String, ch As String, i As Long
    For i = 1 To Len(raw)
        ch = Mid(raw, i, 1)
        If ch >= "0" And ch <= "9" Then s = s & ch
    Next i
    If Left(s, 2) = "84" And Len(s) = 11 Then s = "0" & Mid(s, 3)
    If Len(s) = 9 Then s = "0" & s
    If Len(s) <> 10 Or Left(s, 1) <> "0" Then ChuanHoaSo = "": Exit Function
    ChuanHoaSo = s
End Function

' === FORMAT ===
Private Sub WriteHeaders(ByVal ws As Worksheet)
    ws.Cells.Clear
    ws.Cells(1, 1).Value = "DL SAU KHI T" & ChrW(193) & "C" & vbLf & ChrW(272) & ChrW(218) & "NG " & ChrW(272) & ChrW(7882) & "NH D" & ChrW(7840) & "NG"
    ws.Cells(1, 2).Value = "M" & ChrW(7878) & "NH" & vbLf & "SIM"
    ws.Cells(1, 3).Value = "T" & ChrW(202) & "N QU" & ChrW(7866)
    ws.Cells(1, 4).Value = "C" & ChrW(193) & "T -" & vbLf & "HUNG QU" & ChrW(7866)
    ws.Cells(1, 5).Value = "N" & ChrW(258) & "NG" & vbLf & "L" & ChrW(431) & ChrW(7906) & "NG"
    With ws.Range("A1:E1")
        .Font.Bold = True: .Font.Color = RGB(255, 255, 0): .Font.Size = 11
        .Interior.Color = RGB(0, 100, 0)
        .HorizontalAlignment = xlCenter: .VerticalAlignment = xlCenter
        .WrapText = True: .RowHeight = 40
        .Borders.LineStyle = xlContinuous: .Borders.Color = RGB(0, 80, 0)
    End With
End Sub

Private Sub FormatRow(ByVal ws As Worksheet, ByVal r As Long, ByVal mCode As Long, ByVal chCode As Long)
    Dim rng As Range: Set rng = ws.Range(ws.Cells(r, 1), ws.Cells(r, 5))
    rng.Font.Bold = True: rng.Font.Size = 11: rng.HorizontalAlignment = xlCenter
    rng.Borders.LineStyle = xlContinuous: rng.Borders.Color = RGB(0, 80, 0)
    ws.Cells(r, 1).Interior.Color = RGB(255, 255, 220)
    ws.Cells(r, 3).Interior.Color = RGB(255, 255, 220)
    ' Menh color
    With ws.Cells(r, 2)
        .Font.Color = RGB(255, 255, 255)
        Select Case mCode
            Case 1: .Interior.Color = RGB(0, 100, 200)  ' Thuy
            Case 2: .Interior.Color = RGB(160, 100, 40): .Font.Color = RGB(255, 255, 255) ' Tho
            Case 3: .Interior.Color = RGB(34, 139, 34)  ' Moc
            Case 4: .Interior.Color = RGB(255, 215, 0): .Font.Color = RGB(0, 0, 0)  ' Kim
            Case 5: .Interior.Color = RGB(220, 20, 20)  ' Hoa
        End Select
    End With
    ' CatHung color
    With ws.Cells(r, 4)
        Select Case chCode
            Case 1: .Interior.Color = RGB(0, 128, 0): .Font.Color = RGB(255, 255, 255)
            Case 2: .Interior.Color = RGB(144, 238, 144): .Font.Color = RGB(0, 0, 0)
            Case 3: .Interior.Color = RGB(255, 140, 0): .Font.Color = RGB(255, 255, 255)
            Case 4: .Interior.Color = RGB(220, 20, 20): .Font.Color = RGB(255, 255, 255)
        End Select
    End With
    ' NangLuong color
    With ws.Cells(r, 5)
        If chCode = 4 Then
            .Interior.Color = RGB(220, 20, 20): .Font.Color = RGB(255, 255, 255)
        Else
            .Interior.Color = RGB(0, 128, 0): .Font.Color = RGB(255, 255, 255)
        End If
    End With
End Sub

Private Sub FormatTable(ByVal ws As Worksheet, ByVal lastR As Long)
    If lastR < 2 Then Exit Sub
    ws.Columns(1).ColumnWidth = 18: ws.Columns(2).ColumnWidth = 10
    ws.Columns(3).ColumnWidth = 28: ws.Columns(4).ColumnWidth = 14: ws.Columns(5).ColumnWidth = 10
    Dim r As Long: For r = 2 To lastR: ws.Rows(r).RowHeight = 22: Next r
End Sub

Private Function GetOrCreateSheet(ByVal wb As Workbook, ByVal nm As String) As Worksheet
    Dim ws As Worksheet
    For Each ws In wb.Worksheets
        If StrComp(ws.Name, nm, vbTextCompare) = 0 Then Set GetOrCreateSheet = ws: Exit Function
    Next ws
    Set GetOrCreateSheet = wb.Worksheets.Add(After:=wb.Worksheets(wb.Worksheets.Count))
    GetOrCreateSheet.Name = nm
End Function
