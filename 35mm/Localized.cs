// 35mm 1.2.0 · GPL-2.0
internal static class Localized
{
    static readonly string[][] Messages = {
        new[] { "Instalar o 35mm para este usuário e criar um atalho na área de trabalho? Requer o Stremio oficial.", "Instalar o 35mm e criar um atalho no ambiente de trabalho? Requer o Stremio oficial.", "Install 35mm and create a desktop shortcut? Requires official Stremio.", "¿Instalar 35mm y crear un acceso directo? Requiere Stremio oficial.", "Installer 35mm et créer un raccourci ? Stremio officiel requis.", "35mm installieren und Desktopverknüpfung erstellen? Offizielles Stremio erforderlich.", "Installare 35mm e creare un collegamento? Richiede Stremio ufficiale." },
        new[] { "Ativar atualizações automáticas pelo GitHub ao abrir pelo atalho? Execute o instalador novamente para alterar.", "Ativar atualizações automáticas pelo GitHub ao abrir pelo atalho? Volte a executar o instalador para alterar.", "Enable automatic GitHub updates when launching via shortcut? Run setup again to change this.", "¿Activar actualizaciones automáticas de GitHub al abrir el acceso directo? Repite la instalación para cambiarlo.", "Activer les mises à jour GitHub via le raccourci ? Relancez l’installation pour modifier ce choix.", "Automatische GitHub-Updates beim Start per Verknüpfung aktivieren? Zum Ändern Setup erneut starten.", "Attivare gli aggiornamenti GitHub dal collegamento? Riavvia il programma di installazione per modificare la scelta." },
        new[] { "Instalação concluída. Abrir agora?", "Instalação concluída. Abrir agora?", "Installed. Open now?", "Instalación completa. ¿Abrir ahora?", "Installation terminée. Ouvrir maintenant ?", "Installiert. Jetzt öffnen?", "Installazione completata. Aprire ora?" },
        new[] { "Pacote fora dos limites.", "Pacote demasiado grande.", "Package too large.", "Paquete demasiado grande.", "Paquet trop volumineux.", "Paket zu groß.", "Pacchetto troppo grande." },
        new[] { "Pacote incompleto.", "Pacote incompleto.", "Incomplete package.", "Paquete incompleto.", "Paquet incomplet.", "Unvollständiges Paket.", "Pacchetto incompleto." },
        new[] { "Hash divergente.", "Hash diferente.", "Checksum mismatch.", "Hash incorrecto.", "Empreinte incorrecte.", "Prüfsumme falsch.", "Hash non valido." },
        new[] { "O 35mm já está aberto. Use a janela do Stremio.", "O 35mm já está aberto.", "35mm is already open.", "35mm ya está abierto.", "35mm est déjà ouvert.", "35mm ist bereits geöffnet.", "35mm è già aperto." },
        new[] { "Instale o Stremio oficial para Windows antes de abrir o 35mm.", "Instale primeiro o Stremio oficial.", "Install official Stremio for Windows first.", "Instala primero Stremio oficial para Windows.", "Installez d’abord Stremio officiel pour Windows.", "Zuerst offizielles Stremio für Windows installieren.", "Installa prima Stremio ufficiale per Windows." },
        new[] { "Mantenha a pasta stremio-cinema-web ao lado do executável.", "Mantenha a pasta stremio-cinema-web junto ao executável.", "Keep stremio-cinema-web next to the executable.", "Mantén stremio-cinema-web junto al ejecutable.", "Gardez stremio-cinema-web près de l’exécutable.", "Ordner stremio-cinema-web neben der EXE lassen.", "Mantieni stremio-cinema-web accanto al programma." },
        new[] { "Feche o Stremio completamente, inclusive na bandeja, e abra o 35mm novamente.", "Feche o Stremio na área de notificação e volte a abrir o 35mm.", "Exit Stremio, including the system tray, then reopen 35mm.", "Cierra Stremio en la bandeja y vuelve a abrir 35mm.", "Quittez Stremio dans la zone de notification puis relancez 35mm.", "Stremio auch im Infobereich beenden und 35mm erneut öffnen.", "Chiudi Stremio anche nell’area notifiche e riapri 35mm." },
        new[] { "O Stremio não iniciou.", "O Stremio não iniciou.", "Stremio failed to start.", "Stremio no se inició.", "Échec du lancement de Stremio.", "Stremio konnte nicht starten.", "Avvio Stremio fallito." },
        new[] { "Não foi possível iniciar o 35mm.", "Não foi possível iniciar o 35mm.", "Could not start 35mm.", "No se pudo iniciar 35mm.", "Impossible de lancer 35mm.", "35mm konnte nicht starten.", "Impossibile avviare 35mm." },
    };
    internal static string Get(int id)
    {
        var locale = System.Globalization.CultureInfo.CurrentUICulture;
        int index = locale.TwoLetterISOLanguageName switch {
            "pt" => locale.Name == "pt-PT" ? 1 : 0, "es" => 3, "fr" => 4, "de" => 5, "it" => 6, _ => 2
        };
        return Messages[id][index];
    }
}
