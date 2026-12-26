---
title: Contatti e collegamenti
permalink: /contacts/
description: Come scrivermi, dove incontrarmi a Bolzano e come seguire i nuovi articoli di mmarco.blog.
---

# Contatti e dove trovarmi

Non amo la frenesia dei social network usati come vetrine, ma credo molto nelle conversazioni autentiche. Se un articolo ti ha fatto riflettere, se lavori a scuola o nell'educazione e vuoi confrontarti, oppure se desideri informazioni su un percorso di counseling, ecco i modi più diretti per entrare in contatto.

## Scrivimi direttamente

* **Email personale:** [{{ site.author.email }}](mailto:{{ site.author.email }})

Leggo ogni messaggio personalmente e rispondo appena possibile.

## Di persona a Bolzano

Collaboro come counselor e formatore volontario con lo **Sportello d'Ascolto** dell'**{{ site.author.amaName }}** (con tre incontri gratuiti riservati ai soci AMA):

* **Indirizzo:** {{ site.author.amaAddress }} — *su appuntamento*
* **Scheda e informazioni:** [{{ site.author.amaName }}]({{ site.author.amaUrl }})
* **Segreteria A.M.A.:** [{{ site.author.amaEmail }}](mailto:{{ site.author.amaEmail }})

{% if site.socials and site.socials.length %}
## Profili e riferimenti online

{% for item in site.socials %}* **{{ item.label }}:** [{{ item.handle or item.url }}]({{ item.url }})
{% endfor %}
{% endif %}

## Seguire il blog senza algoritmi

* **Feed RSS / Atom:** [`{{ site.url }}/feed.xml`](/feed.xml) — puoi incollarlo nel tuo lettore RSS preferito (come NetNewsWire, Feedly o Inoreader) per ricevere automaticamente i nuovi articoli.
