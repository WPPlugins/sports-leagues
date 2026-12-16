<?php
/**
 * Sports Leagues :: Games List.
 *
 * The native Games list (edit.php?post_type=sl_game) from boards 9 / 9b (0.15.0 Phase 5b.3b):
 * one Game column with logos and the score, Tournament + stage line, Kick Off, ID, the filter bar
 * and Add result islands (Vue, `admin-games-list`). The query, views and the result route live in
 * Sports_Leagues_Game (5b.3a).
 *
 * @since   0.15.0
 * @package Sports_Leagues
 */

class Sports_Leagues_Games_List {

	/**
	 * Filter params the bar writes, kept from the old controls (Dashboard, Health and saved links use them).
	 *
	 * @since 0.15.0
	 */
	const FILTER_PARAMS = [ '_sl_tournament_id', '_sl_stage_id', '_sl_gameday', '_sl_current_team', '_sl_date_from', '_sl_date_to', '_sl_current_league', '_sl_current_season', '_sl_current_status' ];

	/**
	 * Parent plugin class.
	 *
	 * @var Sports_Leagues
	 * @since 0.15.0
	 */
	protected $plugin = null;

	/**
	 * Per-request list data of a game, by ID.
	 *
	 * @var array
	 * @since 0.15.0
	 */
	protected $games = [];

	/**
	 * Constructor.
	 *
	 * @param Sports_Leagues $plugin Main plugin object.
	 *
	 * @since 0.15.0
	 */
	public function __construct( $plugin ) {
		$this->plugin = $plugin;

		$this->hooks();
	}

	/**
	 * Initiate our hooks.
	 *
	 * @since 0.15.0
	 */
	public function hooks() {
		add_filter( 'manage_edit-sl_game_columns', [ $this, 'columns' ] );
		add_action( 'manage_sl_game_posts_custom_column', [ $this, 'render_column' ], 10, 2 );
		add_filter( 'list_table_primary_column', [ $this, 'primary_column' ], 10, 2 );
		add_filter( 'default_hidden_columns', [ $this, 'default_hidden_columns' ], 10, 2 );
		add_filter( 'post_row_actions', [ $this, 'row_actions' ], 10, 2 );
		add_action( 'restrict_manage_posts', [ $this, 'render_filters' ], 10, 2 );
		add_action( 'manage_posts_extra_tablenav', [ $this, 'render_clear_filters' ] );
		add_action( 'admin_enqueue_scripts', [ $this, 'load_data_to_script' ] );
	}

	/**
	 * Is this request the Games list screen?
	 *
	 * @return bool
	 * @since 0.15.0
	 */
	protected function is_list_screen(): bool {
		$screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;

		return $screen && 'edit-sl_game' === $screen->id;
	}

	/**
	 * Columns: Game (primary, replaces Title), Tournament, Kick Off, ID; Comments stays for Screen Options.
	 *
	 * @param array $columns Column key => label.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	public function columns( $columns ) {
		$output = [
			'cb'              => $columns['cb'] ?? '<input type="checkbox" />',
			'game_scores'     => esc_html__( 'Game', 'sports-leagues' ),
			'game_tournament' => esc_html__( 'Tournament', 'sports-leagues' ),
			'game_datetime'   => esc_html__( 'Kick Off', 'sports-leagues' ),
			'game_id'         => esc_html__( 'ID', 'sports-leagues' ),
		];

		if ( isset( $columns['comments'] ) ) {
			$output['comments'] = $columns['comments'];
		}

		return $output;
	}

	/**
	 * The Game column holds the row actions and the Quick / Bulk Edit data (there's no Title column).
	 *
	 * @param string $column    Default primary column.
	 * @param string $screen_id Screen ID.
	 *
	 * @return string
	 * @since 0.15.0
	 */
	public function primary_column( $column, $screen_id ) {
		return 'edit-sl_game' === $screen_id ? 'game_scores' : $column;
	}

	/**
	 * Comments are hidden until a user turns them on in Screen Options.
	 *
	 * @param array     $hidden Hidden column keys.
	 * @param WP_Screen $screen Screen.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	public function default_hidden_columns( $hidden, $screen ) {
		if ( 'edit-sl_game' === $screen->id ) {
			$hidden[] = 'comments';
		}

		return $hidden;
	}

	/**
	 * Row actions: Edit | Live Desk or Report Live | Edit Structure | View | Trash. Quick Edit goes (the
	 * title is generated). "Live Desk" on a game being reported live, "Report Live" on any other published,
	 * set-up game that isn't finished - both only with live reporting (Premium) and for a user who may report it.
	 *
	 * @param array   $actions Action key => link HTML.
	 * @param WP_Post $post    Post.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	public function row_actions( $actions, $post ) {
		if ( 'sl_game' !== $post->post_type ) {
			return $actions;
		}

		unset( $actions['inline hide-if-no-js'] );

		$first = [];

		if ( isset( $actions['edit'] ) ) {
			$first['edit'] = $actions['edit'];
		}

		$game = $this->get_list_game( absint( $post->ID ) );

		if ( $game['live'] ) {
			$desk_url   = $game['live']['desk_url'];
			$desk_label = __( 'Live Desk', 'sports-leagues' );
		} else {
			$desk_url   = $game['set_up'] && ! $game['finished'] && 'publish' === $post->post_status ? $this->plugin->game->get_live_report_url( absint( $post->ID ) ) : '';
			$desk_label = __( 'Report Live', 'sports-leagues' );
		}

		if ( $desk_url ) {
			$first['sl-live-desk'] = sprintf( '<a href="%s">%s</a>', esc_url( $desk_url ), esc_html( $desk_label ) );
		}

		if ( current_user_can( 'edit_post', $post->ID ) ) {
			$first['edit-game-header'] = sprintf(
				'<a href="%s">%s</a>',
				esc_url( admin_url( 'post.php?post=' . absint( $post->ID ) . '&action=edit&setup-game-structure=yes' ) ),
				esc_html__( 'Edit Structure', 'sports-leagues' )
			);
		}

		foreach ( [ 'view', 'preview' ] as $key ) {
			if ( isset( $actions[ $key ] ) ) {
				$first[ $key ] = $actions[ $key ];
			}
		}

		return array_merge( $first, array_diff_key( $actions, $first ) );
	}

	/**
	 * List data of one game: the sl_games row for a published, set-up game, its meta otherwise.
	 *
	 * @param int $game_id Game ID.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	public function get_list_game( int $game_id ): array {
		if ( isset( $this->games[ $game_id ] ) ) {
			return $this->games[ $game_id ];
		}

		$this->prime_page_rows();

		$row = $this->plugin->game->get_row( $game_id );

		if ( $row ) {
			$game = [
				'set_up'        => true,
				'tournament_id' => absint( $row['tournament_id'] ),
				'stage_id'      => absint( $row['stage_id'] ),
				'group_id'      => absint( $row['group_id'] ),
				'round_id'      => absint( $row['round_id'] ),
				'game_day'      => absint( $row['game_day'] ),
				'home_id'       => absint( $row['home_team'] ),
				'away_id'       => absint( $row['away_team'] ),
				'kickoff'       => '0000-00-00 00:00:00' === $row['kickoff'] ? '' : (string) $row['kickoff'],
				'finished'      => 1 === absint( $row['finished'] ),
				'home_score'    => (string) $row['home_scores'],
				'away_score'    => (string) $row['away_scores'],
				'home_outcome'  => (string) $row['home_outcome'],
				'special'       => (string) $row['special_status'],
			];
		} else {
			$scores = json_decode( (string) get_post_meta( $game_id, '_sl_scores_home', true ) );

			$game = [
				'set_up'        => false,
				'tournament_id' => absint( get_post_meta( $game_id, '_sl_tournament_id', true ) ),
				'stage_id'      => absint( get_post_meta( $game_id, '_sl_stage_id', true ) ),
				'group_id'      => absint( get_post_meta( $game_id, '_sl_group_id', true ) ),
				'round_id'      => absint( get_post_meta( $game_id, '_sl_round_id', true ) ),
				'game_day'      => absint( get_post_meta( $game_id, '_sl_gameday', true ) ),
				'home_id'       => absint( get_post_meta( $game_id, '_sl_team_home', true ) ),
				'away_id'       => absint( get_post_meta( $game_id, '_sl_team_away', true ) ),
				'kickoff'       => (string) get_post_meta( $game_id, '_sl_datetime', true ),
				'finished'      => 'finished' === get_post_meta( $game_id, '_sl_status', true ),
				'home_score'    => (string) get_post_meta( $game_id, '_sl_home_score', true ),
				'away_score'    => (string) get_post_meta( $game_id, '_sl_away_score', true ),
				'home_outcome'  => is_object( $scores ) && isset( $scores->outcome ) ? trim( (string) $scores->outcome ) : '',
				'special'       => (string) get_post_meta( $game_id, '_sl_special_status', true ),
			];
		}

		$timestamp = $game['kickoff'] ? strtotime( $game['kickoff'] ) : false;

		// Being reported live ( get_admin_live_games(): a set-up, unfinished game ): not "waiting", no Add result.
		$game['live'] = $this->plugin->game->get_admin_live_games()[ $game_id ] ?? [];

		$game['no_score'] = $game['finished'] && ( '' === $game['home_score'] || '' === $game['away_score'] || '' === $game['home_outcome'] );
		$game['waiting']  = ! $game['live'] && $game['set_up'] && ! $game['finished'] && '' === $game['special'] && $timestamp && $game['kickoff'] <= current_time( 'mysql' );
		$game['can_add']  = $game['set_up'] && 'publish' === get_post_status( $game_id ) && ( $game['waiting'] || $game['no_score'] ) && current_user_can( 'manage_options' ) && current_user_can( 'edit_post', $game_id );

		$this->games[ $game_id ] = $game;

		return $game;
	}

	/**
	 * One query for the sl_games rows of the page's games.
	 *
	 * @since 0.15.0
	 */
	protected function prime_page_rows() {
		global $wp_query;

		static $primed = false;

		if ( $primed || empty( $wp_query->posts ) ) {
			return;
		}

		$primed = true;

		$this->plugin->game->prime_rows( wp_list_pluck( $wp_query->posts, 'ID' ) );
	}

	/**
	 * Column cells.
	 *
	 * @param string $column  Column key.
	 * @param int    $post_id Game ID.
	 *
	 * @since 0.15.0
	 */
	public function render_column( $column, $post_id ) {
		$post_id = absint( $post_id );

		switch ( $column ) {
			case 'game_scores':
				$this->render_game_cell( $post_id );
				get_inline_data( get_post( $post_id ) );
				break;

			case 'game_tournament':
				$this->render_tournament_cell( $post_id );
				break;

			case 'game_datetime':
				$this->render_kickoff_cell( $post_id );
				break;

			case 'game_id':
				echo '<span class="sl-gl-id">' . absint( $post_id ) . '</span>';
				break;
		}
	}

	/**
	 * Team title + logo (small logo first).
	 *
	 * @param int $team_id Team ID.
	 *
	 * @return array [ name, logo ].
	 * @since 0.15.0
	 */
	protected function get_team( int $team_id ): array {
		$team = $this->plugin->team->get_team_by_id( $team_id );

		return [
			'name' => is_object( $team ) ? (string) $team->title : '',
			'logo' => is_object( $team ) ? (string) ( $team->logo_small ?: $team->logo ) : '',
		];
	}

	/**
	 * Game cell (scoreboard, owner review of 5b.3b): the matchup is the row's link; the score squares
	 * carry the state (filled, dashed while waiting, "-" postponed, red outline without a score) and an
	 * OT / PEN tag on the winner; a status label + Add result beside them. A game being reported live
	 * (board L6-1): the running score in the squares, no winner, and the live chip in the status slot.
	 *
	 * @param int $game_id Game ID.
	 *
	 * @since 0.15.0
	 */
	protected function render_game_cell( int $game_id ) {
		$game   = $this->get_list_game( $game_id );
		$home   = $this->get_team( $game['home_id'] );
		$away   = $this->get_team( $game['away_id'] );
		$status = (string) get_post_status( $game_id );
		$shown  = $game['finished'] && ! $game['no_score'];

		if ( $game['live'] ) {
			$game['home_score'] = (string) $game['live']['home'];
			$game['away_score'] = (string) $game['live']['away'];
		}

		$home_name = $home['name'] ?: __( 'Home team not set', 'sports-leagues' );
		$away_name = $away['name'] ?: __( 'Away team not set', 'sports-leagues' );

		// Who won: the outcome says it (a penalties win can be level on score), the scores otherwise.
		$home_won = in_array( $game['home_outcome'], [ 'ft_win', 'ov_win', 'pen_win' ], true );
		$away_won = in_array( $game['home_outcome'], [ 'ft_loss', 'ov_loss', 'pen_loss' ], true );

		if ( $shown && '' === $game['home_outcome'] ) {
			$home_won = (float) $game['home_score'] > (float) $game['away_score'];
			$away_won = (float) $game['away_score'] > (float) $game['home_score'];
		}

		// The winner's tag: overtime or penalties.
		$tag_text  = '';
		$tag_title = '';

		if ( $shown && str_starts_with( $game['home_outcome'], 'ov_' ) ) {
			$tag_text  = _x( 'OT', 'overtime, short tag next to a score', 'sports-leagues' );
			$tag_title = __( 'Overtime', 'sports-leagues' );
		} elseif ( $shown && str_starts_with( $game['home_outcome'], 'pen_' ) ) {
			$tag_text  = _x( 'PEN', 'penalty shootout, short tag next to a score', 'sports-leagues' );
			$tag_title = __( 'Penalties', 'sports-leagues' );
		}

		$square = $this->get_square_state( $game, $status );

		$sides = [
			'home' => [ $home_name, $home['logo'], $game['home_score'], $home_won ],
			'away' => [ $away_name, $away['logo'], $game['away_score'], $away_won ],
		];

		$edit_url = get_edit_post_link( $game_id );
		$date     = $this->format_date( $game['kickoff'] );
		$tag      = $edit_url ? 'a' : 'span';

		/* translators: 1: home team, 2: away team, 3: kickoff date */
		$aria = sprintf( __( 'Edit game: %1$s v %2$s, %3$s', 'sports-leagues' ), $home_name, $away_name, $date ?: __( 'no date', 'sports-leagues' ) );
		?>
		<div class="sl-gl-game">
			<<?php echo esc_html( $tag ); ?> class="sl-gl-teams"<?php echo $edit_url ? ' href="' . esc_url( $edit_url ) . '" aria-label="' . esc_attr( $aria ) . '"' : ''; ?>>
				<?php foreach ( $sides as $side => $data ) : ?>
					<?php
					$classes = [ 'sl-gl-t', 'sl-gl-t--' . $side ];

					if ( $shown ) {
						$classes[] = $data[3] ? 'is-win' : 'is-lose';
					}

					// Board 9c variant B: the number, an en dash when postponed or missing; waiting = an empty dashed square.
					$score = '';

					if ( 'score' === $square || 'bad' === $square ) {
						$score = '' === $data[2] ? '–' : $data[2];
					} elseif ( 'pst' === $square ) {
						$score = '–';
					}
					?>
					<span class="<?php echo esc_attr( implode( ' ', $classes ) ); ?>">
						<?php if ( $data[1] ) : ?>
							<img src="<?php echo esc_url( $data[1] ); ?>" alt="" width="24" height="24" loading="lazy">
						<?php else : ?>
							<span class="sl-gl-nologo"></span>
						<?php endif; ?>
						<span class="sl-gl-n"><?php echo esc_html( $data[0] ); ?></span>
						<span class="<?php echo esc_attr( 'sl-gl-s' . ( $square ? ' is-' . $square : '' ) ); ?>"><?php echo esc_html( $score ); ?></span>
						<span class="sl-gl-tag"<?php echo $data[3] && $tag_title ? ' title="' . esc_attr( $tag_title ) . '"' : ''; ?>><?php echo esc_html( $data[3] ? $tag_text : '' ); ?></span>
					</span>
				<?php endforeach; ?>
			</<?php echo esc_html( $tag ); ?>>
			<?php if ( $game['live'] ) : ?>
				<div class="sl-gl-livew"><?php echo Sports_Leagues_Admin_UI::live_chip( $game['live'], $game['live']['desk_url'] ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in live_chip() ?></div>
			<?php else : ?>
				<?php $this->render_status_slot( $game_id, $game, $status, $home_name, $away_name, $home['logo'], $away['logo'] ); ?>
			<?php endif; ?>
		</div>
		<?php
	}

	/**
	 * The score squares' state: score (outlined), wait (dashed), next (grey, a game still to come),
	 * pst ("-"), bad (red outline) or '' (no squares: a draft, a game not set up).
	 *
	 * @param array  $game        List data.
	 * @param string $post_status Post status.
	 *
	 * @return string
	 * @since 0.15.0
	 */
	protected function get_square_state( array $game, string $post_status ): string {
		// The running score of a game being reported live.
		if ( $game['live'] ?? [] ) {
			return 'score';
		}

		if ( $game['no_score'] ) {
			return 'bad';
		}

		if ( $game['finished'] ) {
			return 'score';
		}

		if ( 'publish' !== $post_status ) {
			return '';
		}

		if ( in_array( $game['special'], [ 'PST', 'CANC', 'ABD' ], true ) ) {
			return 'pst';
		}

		if ( $game['waiting'] ) {
			return 'wait';
		}

		return $game['set_up'] ? 'next' : '';
	}

	/**
	 * Status slot: a short label when it means something; Add result (a Vue island) for a game waiting
	 * for a result or finished without a score.
	 *
	 * @param int    $game_id     Game ID.
	 * @param array  $game        List data.
	 * @param string $post_status Post status.
	 * @param string $home_name   Home team.
	 * @param string $away_name   Away team.
	 * @param string $home_logo   Home logo URL.
	 * @param string $away_logo   Away logo URL.
	 *
	 * @since 0.15.0
	 */
	protected function render_status_slot( int $game_id, array $game, string $post_status, string $home_name, string $away_name, string $home_logo, string $away_logo ) {
		$label = $this->get_status_label( $game, $post_status );

		$data = [];

		if ( $game['can_add'] ) {
			$sub = $this->format_date( $game['kickoff'] );

			if ( $game['game_day'] ) {
				/* translators: %d: game day number */
				$sub .= ' · ' . sprintf( __( 'Game day %d', 'sports-leagues' ), $game['game_day'] );
			}

			$data = [
				'id'    => $game_id,
				'home'  => [
					'name' => $home_name,
					'logo' => $home_logo,
				],
				'away'  => [
					'name' => $away_name,
					'logo' => $away_logo,
				],
				'sub'   => $sub,
				'label' => $label ? $label['key'] : '',
			];
		}
		?>
		<div class="sl-gl-st"<?php echo $data ? ' data-sl-gl-add="' . esc_attr( wp_json_encode( $data ) ) . '"' : ''; ?>>
			<?php if ( $label ) : ?>
				<span class="sl-gl-lab <?php echo esc_attr( $label['class'] ); ?>">
					<?php if ( $label['icon'] ) : ?>
						<span class="dashicons <?php echo esc_attr( $label['icon'] ); ?>" aria-hidden="true"></span>
					<?php else : ?>
						<span class="sl-gl-dot" aria-hidden="true"></span>
					<?php endif; ?>
					<?php echo esc_html( $label['label'] ); ?>
				</span>
			<?php endif; ?>
			<?php if ( $data ) : ?>
				<?php /* translators: 1: home team, 2: away team */ ?>
				<button type="button" class="button button-small anwp-btn-icon sl-gl-add" aria-haspopup="dialog" aria-label="<?php echo esc_attr( sprintf( __( 'Add result: %1$s v %2$s', 'sports-leagues' ), $home_name, $away_name ) ); ?>"><span class="dashicons dashicons-plus-alt2" aria-hidden="true"></span><?php echo esc_html__( 'Add result', 'sports-leagues' ); ?></button>
			<?php endif; ?>
		</div>
		<?php
	}

	/**
	 * The game's status label, or none. Overtime / penalties are tags on the score, not labels.
	 *
	 * @param array  $game        List data.
	 * @param string $post_status Post status.
	 *
	 * @return array [ key, label, class, icon ('' = a dot) ] or [].
	 * @since 0.15.0
	 */
	protected function get_status_label( array $game, string $post_status ): array {
		$view = sanitize_key( wp_unslash( $_GET['sl_view'] ?? '' ) ); // phpcs:ignore WordPress.Security.NonceVerification

		// Draft, Pending, Scheduled...: WordPress says it in the Title column, which this list doesn't have.
		if ( 'publish' !== $post_status ) {
			$status = get_post_status_object( $post_status );

			return [
				'key'   => 'status',
				'label' => $status ? $status->label : $post_status,
				'class' => 'is-muted',
				'icon'  => 'dashicons-edit',
			];
		}

		if ( $game['no_score'] ) {
			return [
				'key'   => 'noscore',
				'label' => __( 'No score', 'sports-leagues' ),
				'class' => 'is-bad',
				'icon'  => 'dashicons-warning',
			];
		}

		$special_icons = [
			'PST'  => 'dashicons-clock',
			'CANC' => 'dashicons-no-alt',
			'ABD'  => 'dashicons-dismiss',
		];

		if ( isset( $special_icons[ $game['special'] ] ) ) {
			return [
				'key'   => strtolower( $game['special'] ),
				'label' => $this->plugin->game->get_special_statuses()[ $game['special'] ],
				'class' => 'is-muted',
				'icon'  => $special_icons[ $game['special'] ],
			];
		}

		// The Waiting view says it already; so do the dashed squares + Add result (owner review), so the
		// word shows only for a user who can't add the result.
		if ( $game['waiting'] && 'waiting' !== $view && ! $game['can_add'] ) {
			return [
				'key'   => 'waiting',
				'label' => __( 'Waiting', 'sports-leagues' ),
				'class' => 'is-warn',
				'icon'  => '',
			];
		}

		return [];
	}

	/**
	 * Kickoff date of a list row ("Sat 4 Apr 2026"), '' without a kickoff.
	 *
	 * @param string $kickoff Site-local Y-m-d H:i:s.
	 *
	 * @return string
	 * @since 0.15.0
	 */
	protected function format_date( string $kickoff ): string {
		$timestamp = $kickoff ? strtotime( $kickoff ) : false;

		if ( ! $timestamp ) {
			return '';
		}

		/* translators: kickoff date in the Games list, PHP date format (https://www.php.net/manual/datetime.format.php) */
		return date_i18n( _x( 'D j M Y', 'games list kickoff date', 'sports-leagues' ), $timestamp );
	}

	/**
	 * The tournament filter's ID, 0 when none is set (or it's `none`).
	 *
	 * @return int
	 * @since 0.15.0
	 */
	protected function get_filter_tournament_id(): int {
		return absint( $_GET['_sl_tournament_id'] ?? 0 ); // phpcs:ignore WordPress.Security.NonceVerification
	}

	/**
	 * Tournament cell: logo + tournament + one stage line. With a tournament filter set, only the stage.
	 *
	 * @param int $game_id Game ID.
	 *
	 * @since 0.15.0
	 */
	protected function render_tournament_cell( int $game_id ) {
		$game = $this->get_list_game( $game_id );

		if ( ! $game['tournament_id'] ) {
			echo '<span class="sl-gl-muted">' . esc_html__( 'No tournament', 'sports-leagues' ) . '</span>';
			return;
		}

		$tournament = $this->plugin->tournament->get_tournament( $game['tournament_id'] );

		if ( ! is_object( $tournament ) ) {
			/* translators: %d: ID of a tournament that no longer exists */
			echo '<span class="sl-gl-muted">' . esc_html( sprintf( __( 'Missing tournament #%d', 'sports-leagues' ), $game['tournament_id'] ) ) . '</span>';
			return;
		}

		$line = $this->get_stage_line( $tournament, $game );

		if ( $this->get_filter_tournament_id() === $game['tournament_id'] ) {
			echo '<span class="sl-gl-ts is-only">' . esc_html( $line ) . '</span>';
			return;
		}
		?>
		<div class="sl-gl-tour">
			<?php if ( $tournament->logo ) : ?>
				<img src="<?php echo esc_url( $tournament->logo ); ?>" alt="" width="28" height="28" loading="lazy">
			<?php else : ?>
				<span class="sl-gl-tile"><?php echo Sports_Leagues_Admin_UI::icon( 'tournament', 16 ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in icon() ?></span>
			<?php endif; ?>
			<span class="sl-gl-tx">
				<a class="sl-gl-tn" href="<?php echo esc_url( admin_url( 'post.php?post=' . absint( $tournament->id ) . '&action=edit' ) ); ?>"><?php echo esc_html( $tournament->title ); ?></a>
				<?php if ( $line ) : ?>
					<span class="sl-gl-ts"><?php echo esc_html( $line ); ?></span>
				<?php endif; ?>
			</span>
		</div>
		<?php
	}

	/**
	 * Stage line: stage · group (when the stage has several) · round title (knockout) · Game day.
	 *
	 * @param object $tournament get_tournament() object.
	 * @param array  $game       List data.
	 *
	 * @return string
	 * @since 0.15.0
	 */
	protected function get_stage_line( $tournament, array $game ): string {
		$parts = [];

		foreach ( is_array( $tournament->stages ) ? $tournament->stages : [] as $stage ) {
			if ( absint( $stage->id ) !== $game['stage_id'] ) {
				continue;
			}

			$parts[] = $stage->title;

			$groups = is_array( $stage->groups ) ? $stage->groups : [];

			if ( count( $groups ) > 1 ) {
				foreach ( $groups as $group ) {
					if ( absint( $group->id ?? 0 ) === $game['group_id'] && ! empty( $group->title ) ) {
						$parts[] = $group->title;
					}
				}
			}

			if ( 'knockout' === $stage->type ) {
				$round = $game['round_id'] ?: 1;

				/* translators: %d: knockout round number */
				$parts[] = $this->plugin->tournament->get_round_title( $round, $stage->id ) ?: sprintf( __( 'Round %d', 'sports-leagues' ), $round );
			}
		}

		if ( $game['game_day'] ) {
			/* translators: %d: game day number */
			$parts[] = sprintf( __( 'Game day %d', 'sports-leagues' ), $game['game_day'] );
		}

		return implode( ' · ', array_filter( $parts ) );
	}

	/**
	 * Kick Off cell: date, time under it ("Time to be defined" for TBD).
	 *
	 * @param int $game_id Game ID.
	 *
	 * @since 0.15.0
	 */
	protected function render_kickoff_cell( int $game_id ) {
		$game = $this->get_list_game( $game_id );
		$date = $this->format_date( $game['kickoff'] );

		if ( ! $date ) {
			echo '<span class="sl-gl-muted">' . esc_html__( 'No date', 'sports-leagues' ) . '</span>';
			return;
		}
		?>
		<div class="sl-gl-kick">
			<span class="sl-gl-kd"><?php echo esc_html( $date ); ?></span>
			<?php if ( 'TBD' === $game['special'] ) : ?>
				<span class="sl-gl-badge"><?php echo esc_html__( 'Time to be defined', 'sports-leagues' ); ?></span>
			<?php else : ?>
				<span class="sl-gl-kt"><?php echo esc_html( date_i18n( get_option( 'time_format' ), strtotime( $game['kickoff'] ) ) ); ?></span>
			<?php endif; ?>
		</div>
		<?php
	}

	/**
	 * Current filter values, as the URL holds them.
	 *
	 * @param array $keys Param names.
	 *
	 * @return array Param => value, empty ones left out.
	 * @since 0.15.0
	 */
	protected function get_current_params( array $keys ): array {
		$output = [];

		foreach ( $keys as $key ) {
			$value = sanitize_text_field( wp_unslash( $_GET[ $key ] ?? '' ) ); // phpcs:ignore WordPress.Security.NonceVerification

			if ( '' !== $value ) {
				$output[ $key ] = $value;
			}
		}

		return $output;
	}

	/**
	 * Does the site have games or tournaments? A new site gets no filter bar.
	 *
	 * @return bool
	 * @since 0.15.0
	 */
	protected function has_content(): bool {
		return $this->has_games() || ! empty( $this->plugin->tournament->get_tournaments() );
	}

	/**
	 * Does the site have a game in any status?
	 *
	 * @return bool
	 * @since 0.15.0
	 */
	protected function has_games(): bool {
		return array_sum( array_map( 'absint', (array) wp_count_posts( 'sl_game' ) ) ) > 0;
	}

	/**
	 * Filter bar mount (Vue fills it). The hidden inputs keep the current filters if the bundle fails.
	 *
	 * @param string $post_type Post type.
	 * @param string $which     top or bottom.
	 *
	 * @since 0.15.0
	 */
	public function render_filters( $post_type, $which = 'top' ) {
		if ( 'sl_game' !== $post_type || 'top' !== $which || ! $this->has_content() ) {
			return;
		}

		echo '<div id="sl-gl-filters" class="sl-gl-filters">';

		foreach ( $this->get_current_params( self::FILTER_PARAMS ) as $key => $value ) {
			echo '<input type="hidden" name="' . esc_attr( $key ) . '" value="' . esc_attr( $value ) . '">';
		}

		echo '</div>';

		// Outside the mount: the view survives a Filter submit.
		foreach ( $this->get_current_params( [ 'sl_view' ] ) as $key => $value ) {
			echo '<input type="hidden" name="' . esc_attr( $key ) . '" value="' . esc_attr( $value ) . '">';
		}
	}

	/**
	 * The URL with every filter cleared (view, status and sort kept).
	 *
	 * @return string
	 * @since 0.15.0
	 */
	public function get_clear_url(): string {
		$args = array_merge( [ 'post_type' => 'sl_game' ], $this->get_current_params( [ 'post_status', 'sl_view', 'orderby', 'order' ] ) );

		return add_query_arg( array_map( 'rawurlencode', $args ), admin_url( 'edit.php' ) );
	}

	/**
	 * "Clear filters" after WP's Filter button, while a filter is applied.
	 *
	 * @param string $which top or bottom.
	 *
	 * @since 0.15.0
	 */
	public function render_clear_filters( $which ) {
		if ( 'top' !== $which || ! $this->is_list_screen() ) {
			return;
		}

		if ( empty( $this->get_current_params( self::FILTER_PARAMS ) ) ) {
			return;
		}

		echo '<div class="alignleft actions sl-gl-clear"><a class="button-link" href="' . esc_url( $this->get_clear_url() ) . '">' . esc_html__( 'Clear filters', 'sports-leagues' ) . '</a></div>';
	}

	/**
	 * Filter bar + empty state payload for the `admin-games-list` bundle.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	public function get_payload(): array {
		global $wpdb;

		// phpcs:ignore WordPress.DB.DirectDatabaseQuery
		$rows = $wpdb->get_results( "SELECT tournament_id, COUNT(*) AS games FROM {$wpdb->prefix}sl_games GROUP BY tournament_id", ARRAY_A );

		$games = [];

		foreach ( $rows ?: [] as $row ) {
			$games[ absint( $row['tournament_id'] ) ] = absint( $row['games'] );
		}

		$tournaments = [];

		foreach ( $this->plugin->tournament->get_tournaments() as $tournament ) {
			$stages = [];

			foreach ( is_array( $tournament->stages ) ? $tournament->stages : [] as $stage ) {
				$stages[] = [
					'id'    => absint( $stage->id ),
					'title' => (string) $stage->title,
				];
			}

			$tournaments[] = [
				'id'     => absint( $tournament->id ),
				'title'  => (string) $tournament->title,
				'logo'   => (string) $tournament->logo,
				'games'  => $games[ absint( $tournament->id ) ] ?? 0,
				'stages' => $stages,
				'league' => absint( $tournament->league_id ),
				'season' => absint( $tournament->season_id ),
			];
		}

		$leagues = [];

		foreach ( $this->plugin->league->get_leagues_list() as $league ) {
			$leagues[] = [
				'id'   => absint( $league->id ),
				'name' => (string) $league->name,
			];
		}

		$seasons = [];

		foreach ( $this->plugin->season->get_season_options() as $season_id => $season_name ) {
			$seasons[] = [
				'id'   => absint( $season_id ),
				'name' => (string) $season_name,
			];
		}

		// Status dropdown: _sl_status values, then the special statuses ( handle_custom_filter() ).
		$statuses = [
			[
				'key'   => 'upcoming',
				'label' => __( 'Upcoming', 'sports-leagues' ),
			],
			[
				'key'   => 'finished',
				'label' => __( 'Finished', 'sports-leagues' ),
			],
		];

		foreach ( $this->plugin->game->get_special_statuses() as $code => $label ) {
			$statuses[] = [
				'key'   => $code,
				'label' => $label,
			];
		}

		$teams = [];

		foreach ( $this->plugin->team->get_team_objects() as $team ) {
			$teams[] = [
				'id'   => absint( $team->id ),
				'name' => (string) $team->title,
				'logo' => (string) ( $team->logo_small ?: $team->logo ),
			];
		}

		$filters = $this->get_current_params( self::FILTER_PARAMS );

		return [
			'filters'     => [
				'tournament' => $filters['_sl_tournament_id'] ?? '',
				'stage'      => $filters['_sl_stage_id'] ?? '',
				'gameday'    => $filters['_sl_gameday'] ?? '',
				'team'       => $filters['_sl_current_team'] ?? '',
				'dateFrom'   => $filters['_sl_date_from'] ?? '',
				'dateTo'     => $filters['_sl_date_to'] ?? '',
				'league'     => $filters['_sl_current_league'] ?? '',
				'season'     => $filters['_sl_current_season'] ?? '',
				'status'     => $filters['_sl_current_status'] ?? '',
			],
			'filtered'    => ! empty( $filters ),
			'totalGames'  => array_sum( $games ),
			'tournaments' => $tournaments,
			'teams'       => $teams,
			'leagues'     => $leagues,
			'seasons'     => $seasons,
			'statuses'    => $statuses,
			'startOfWeek' => absint( get_option( 'start_of_week', 1 ) ),
			'hasGames'    => $this->has_games(),
			'icons'       => [
				'tournament'    => Sports_Leagues_Admin_UI::icon( 'tournament', 16 ),
				'tournament_lg' => Sports_Leagues_Admin_UI::icon( 'tournament', 24 ),
				'game'          => Sports_Leagues_Admin_UI::icon( 'game', 24 ),
			],
			'urls'        => [
				'clear'         => $this->get_clear_url(),
				'addTournament' => admin_url( 'post-new.php?post_type=sl_tournament' ),
				'addGame'       => admin_url( 'post-new.php?post_type=sl_game' ),
				'edit'          => admin_url( 'post.php?action=edit&post=' ),
			],
		];
	}

	/**
	 * Payload for the list's Vue islands (JSON keeps numbers and booleans).
	 *
	 * @param string $hook_suffix Admin page.
	 *
	 * @since 0.15.0
	 */
	public function load_data_to_script( $hook_suffix ) {
		if ( 'edit.php' !== $hook_suffix || ! $this->is_list_screen() ) {
			return;
		}

		wp_add_inline_script( 'sl_admin', 'window._slGamesList = ' . wp_json_encode( $this->get_payload() ) . ';', 'before' );
	}
}
