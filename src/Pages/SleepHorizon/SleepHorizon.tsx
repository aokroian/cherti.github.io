import { Link } from "react-router-dom";
import "./SleepHorizon.css";

// Keep in step with SleepHorizonRu.tsx, including the date.
export default function SleepHorizon() {
    return (
        <article className="page-section sleep-horizon">
            <Link className="sleep-horizon__language" to="/sleep-horizon/ru" lang="ru" hrefLang="ru">Русский</Link>
            <h1 className="page-heading">Sleep Horizon</h1>
            <p>A baby sleep log for iPhone and Apple Watch, shared by both parents.</p>

            <section className="sleep-horizon__summary" aria-labelledby="short">
                <h2 id="short">Privacy in short</h2>
                <ul>
                    <li>Your baby's sleep log stays on your devices and in iCloud. We can't see it.</li>
                    <li>There are no accounts, no ads, no analytics of ours and no tracking.</li>
                    <li>Only the people you invite can see a log.</li>
                </ul>
            </section>

            <section className="sleep-horizon__section" id="privacy" aria-labelledby="privacy-heading">
                <h2 id="privacy-heading">Privacy policy</h2>
                <p>Last updated: 23 December 2026</p>

                <h3>What the app stores</h3>
                <p>
                    What you enter: your baby's name and, if you add it, birth date; sleep times and notes; night
                    hours; and the name you give yourself, such as "Mom" or "Dad".
                </p>

                <h3>Where it's stored</h3>
                <p>
                    On your iPhone and in your own iCloud. Your Apple Watch gets what it shows from your iPhone. We
                    have no servers, so none of it comes to us. Apple runs iCloud
                    under <a href="https://www.apple.com/legal/privacy/">its own privacy policy</a>.
                </p>

                <h3>Sharing with someone</h3>
                <p>
                    If you invite someone to a log, they can see and change everything in it, through Apple's iCloud
                    sharing. The shared log stays in the iCloud of the person who created it.
                </p>
                <p>
                    You can stop sharing at any time in the app. The other person then loses access to the log, but
                    keeps any backup or export their iPhone made before that.
                </p>

                <h3>Backups and exports</h3>
                <p>
                    Once a day the app saves a backup file to your own iCloud Drive, in the Sleep Horizon folder. When
                    iCloud Drive is off, it stays on your iPhone. A file you export goes only where you send it.
                </p>

                <h3>What we receive</h3>
                <p>Nothing from your log. There are two cases where something reaches us:</p>
                <ul>
                    <li>
                        <strong>Crash reports from Apple.</strong> If you've agreed in iOS to share analytics with app
                        developers, Apple gives us crash reports and usage totals. They don't say who you are and
                        don't contain your log. You can turn this off in the Settings app under Privacy &amp; Security
                        → Analytics &amp; Improvements.
                    </li>
                    <li>
                        <strong>Your emails.</strong> If you write to us, we get your address and what you send, and
                        use them only to answer you. The app can make a diagnostic report for sync problems. It
                        contains your baby's name and the names of the people you share with, but never your notes,
                        and it's sent only if you share it yourself.
                    </li>
                </ul>

                <h3>Deleting your data</h3>
                <ul>
                    <li>You can delete any sleep, or a whole log, in the app.</li>
                    <li>Deleting the app removes the copy on that device, but not the one in iCloud.</li>
                    <li>
                        To remove the iCloud copy, open the Settings app, tap your name, then iCloud, and manage the
                        storage of Sleep Horizon. Backup files are in the Files app, under iCloud Drive → Sleep
                        Horizon.
                    </li>
                    <li>To have an email you sent us deleted, write to the address below.</li>
                </ul>

                <h3>Children</h3>
                <p>
                    The app is made for parents and caregivers, not for children to use. What it holds about your
                    child is what you enter, and it's handled as described above.
                </p>

                <h3>Changes</h3>
                <p>If this policy changes, the new version appears here with a new date.</p>
            </section>

            <section className="sleep-horizon__section" id="support" aria-labelledby="support-heading">
                <h2 id="support-heading">Support</h2>
                <p>
                    Questions, problems or ideas? Write
                    to <a href="mailto:shrekfactory@gmail.com">shrekfactory@gmail.com</a>.
                </p>
                <p>
                    If syncing is the problem, open the app and go to Settings → Help. The diagnostic report there
                    helps us find out why. Sending it is up to you.
                </p>
            </section>

            <p className="sleep-horizon__note">
                Sleep Horizon records what you enter. It isn't a medical device and gives no medical advice.
            </p>
        </article>
    );
}
