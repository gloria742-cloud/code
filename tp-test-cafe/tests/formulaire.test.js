
import { Selector } from 'testcafe';

fixture`Test du formulaire`
    .page('http://localhost:3000');

test('Le nom doit être affiché en majuscules', async t => {
    await t
        .typeText('#nom', 'gloria')
        .click('button')
        .expect(Selector('#resultat').innerText)
        .eql('GLORIA');
});
