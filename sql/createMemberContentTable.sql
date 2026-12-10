Use lysian_archive;

CREATE TABLE member_content (
    id INT PRIMARY KEY AUTO_INCREMENT,
    content MEDIUMTEXT NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO member_content (id, content)
VALUES (1, '
<div class="member-content">

    <div class="centered member-introduction">
        <p class="member-eyebrow">
            &#10022; The Lysian Archive &#10022;
        </p>

        <h2>Beyond the Published Pages</h2>

        <p><i>A little something for our members</i></p>
    </div>

    <hr>

    <div class="member-letter">
        <p>Dear reader,</p>

        <p>
            Welcome to this little corner of the Lysian Archive!
        </p>

        <p>
            The world of Lysies has become quite a passion project
            of mine, and there is so much more to it than what
            has made its way into the pages of Kat &amp; Leo.
            Between writing, illustrating, and building this
            little archive, I am constantly finding new things
            about this world that I want to share.
        </p>

        <p>
            I wanted to dedicate a little space here to those of
            you who are curious about what comes next. Here, you
            will occasionally find snippets from upcoming chapters,
            unpublished material, and perhaps a few secrets about
            the world and its inhabitants.
        </p>

        <p>
            Thank you for exploring this world with me.
        </p>

        <p>Happy reading!</p>

        <p class="member-signature">- Pinkymus</p>
    </div>

    <hr>

    <div class="centered">
        <h3>A glimpse of what is to come</h3>

        <p>
            Kat &amp; Leo — Vol. 2
            <br>
            <i>Obedience is Freedom</i>
        </p>
    </div>

    <article class="chapter-preview bordered padded-small"
             tabindex="0"
             aria-label="Unpublished chapter preview">

        <h4 class="centered">Chapter 1</h4>
        <h3 class="centered">A New Battlefield</h3>

        <p>
            Katharina stood with a pineapple-looking fruit in one
            hand and a bedazzled goblet in the other.
        </p>

        <p>
            They were only two among the countless gifts strewn
            around her, piled into glittering mountains at the
            side of the ballroom. Silver boxes sat half buried
            beneath embroidered fabrics. Jeweled weapons rested
            beside baskets of exotic fruit, and sculptures of
            ivory, glass, and polished stone stared out from
            between towers of wrapped parcels.
        </p>

        <p>
            Katharina did not merely stand among the gifts.
            She was part of them.
        </p>

        <p>
            She, too, was just another trinket presented to the
            imperial prince on his twenty-fourth birthday.
        </p>

        <p class="centered">&#10022;</p>

    </article>

    <p class="member-footer centered">
        Unpublished manuscript &middot; Subject to change
        <br>
        Exclusive to members of the Lysian Archive.
    </p>

</div>

');