/*CMD
  command: Redirect.html
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

<!DOCTYPE html>
<html>
<head>
    <title>Redirecting...</title>
    <script type="text/javascript">
        var redirectList = [
            "https://otieu.com/4/9901918",
            "https://otieu.com/4/9971757"
        ];

        var randomIndex = Math.floor(Math.random() * redirectList.length);
        var randomUrl = redirectList[randomIndex];
        
        window.location.href = randomUrl;
    </script>
</head>
<body>
    <p>If you are not redirected automatically, please wait a moment...</p>
</body>
</html>
