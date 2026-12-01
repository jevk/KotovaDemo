# Kotovan siivousvuorodemo

Kotova auttaa siivoustyön esihenkilöä täyttämään avoimet vuorot ilman päällekkäisiä varauksia. Demon päivävuorot, siivoojat ja kohteet ovat kuvitteellisia. Oletuskieli on suomi. Kielivalikosta voi valita myös englannin tai ruotsin. Teema seuraa oletuksena järjestelmän asetusta. Ylävalikosta voi valita vaalean tai tumman teeman.

## Kokeile demoa

Avaa [demo](https://jevk.fi/kotovaDemo) selaimessa. Projektissa mukana oleva käännös toimii suoraan tiedostosta. Aloitusviikko on **7.–13. joulukuuta 2026**, ja suomenkielisessä näkymässä se näkyy muodossa **Viikko 50 (07.12.2026)**. Viikkotunnisteen päivämäärä on kyseisen ISO-viikon maanantai.

1. Valitse **Jokirannan klinikan** avoin vuoro maanantaina 7. joulukuuta.
2. Valitse **Matti Meikäläinen**. Kotova näyttää hänen päällekkäisen vuoronsa **Vaahterapihassa** klo 10.00–12.00 ja estää valinnan vahvistamisen.
3. Poista Matti valinnasta. Etsi **Liisa Mallinen** ja **Teppo Testaaja** siivoojalistan yläpuolella olevasta hakukentästä, valitse molemmat ja vahvista valinta. Molemmat tallennetaan vuoroon samalla kertaa, ja maanantain vuorotilanne päivittyy heti.
4. Siirry **Hallinta**-sivulle ja lisää kuvitteellinen siivooja ja kohde. Palaa vuorosuunnitteluun, valitse **Uusi vuoro** ja hae lisäämäsi tiedot kohde- ja siivoojakentistä. Voit luoda avoimen vuoron jättämällä siivoojan valitsematta.

Uudet vuorot voivat alkaa aikaisintaan nykyhetkestä. Päättyneet vuorot näkyvät vuorolistassa, ja niiden siivoojavalinnat on lukittu. Vuorosuunnittelu käyttää Helsingin aikaa.

Palauta esimerkkitiedot valitsemalla **Hallinta**-sivulla **Palauta demo**. Kielivalinta ja teema säilyvät.

## Toteutus

Demo on staattinen selainsovellus, joka on toteutettu TypeScriptillä, HTML:llä ja CSS:llä. TypeScript-mallissa on luokat `Worker`, `Site`, `Shift` ja `Timetable`. Jokainen vuoro viittaa kohteeseen ja siivoojalistaan. Vuorosuunnittelu tarkistaa kunkin valitun siivoojan vuorot ennen uuden vuoron tai siivoojamuutoksen tallentamista.

Kuvitteelliset tiedot ja asetukset tallennetaan selaimeen selainprofiili- ja sivustokohtaisesti. Sovelluksella ei ole taustapalvelinta tai yhteyksiä yrityksen järjestelmiin, eikä se lähetä sovellustietoja verkon kautta. Käytä hallintalomakkeita kokeillessasi kuvitteellisia tietoja.

Voit kääntää TypeScript-lähdekoodiin tehdyt muutokset ja tarkistaa tyypit seuraavilla komennoilla.

```sh
npm ci
npm run build
npm run check
```

## Testaus ja rajaus

TypeScript-käännös on tarkistettu ja demoa on kokeiltu Chromiumissa työpöytä- ja mobiilinäkymissä. Selaintesteissä tarkistettiin valintakenttien haku, usean siivoojan valinta, päällekkäisten varausten esto, aiemmin tallennetut yhden siivoojan vuorot, Helsingin aikaan perustuvat aikarajat, kaikki kolme kieltä, teemavalinnat, ISO-viikkojen vaihtuminen, demon palautus ja käynnistys suoraan tiedostosta.

Hallinnassa voi lisätä, muokata ja poistaa siivoojia ja kohteita. Poistettu tieto katoaa hallinnasta ja uusien vuorojen valintakentistä. Aiemmin luoduissa vuoroissa tieto säilyy. Demon rajauksen ulkopuolelle jäävät yön yli jatkuvat vuorot, siirtymäajat kohteiden välillä ja usean käyttäjän yhteinen vuorosuunnittelu.
