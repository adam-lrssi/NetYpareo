import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function Login_Pedagogie() {
    return(
        <div className="container-login">
            <div className="header-login">
                <div className="logo">
                    <img src="../../public/logo.png" alt="Logo IMIE Paris" />
                </div>
            </div>

            <div className="content-login">
                <div className="rect">
                    <div className="form">
                        <h1>Connexion</h1>
                        <p>Espace Pédagogie</p>
                        <form action="#">
                            <Input type="text" id="identifiant" name="identifiant" placeholder="Identifiant" required />
                            <Input type="password" id="password" name="password" placeholder="Mot de Passe" />

                            <Button type="submit">Se connecter</Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}